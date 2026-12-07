import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location('sonar_metrics', Path(__file__).parents[1] / 'collect-sonar-metrics.py')
sonar = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sonar)


class SonarEvidenceTests(unittest.TestCase):
    def test_unavailable_server_cannot_produce_metrics_or_a_verdict(self):
        result = sonar.collect('http://localhost:9000', ['demo'], '',
                               request=lambda *args, **kwargs: {'error': 'URLError', 'reason': 'refused'})
        self.assertEqual(result['status'], 'UNAVAILABLE')
        self.assertEqual(result['projects'], [])

    def test_only_supported_metrics_are_requested_and_rating_is_not_a_percentage(self):
        def api(path, params=None, raw=False):
            if path == '/api/server/version':
                return 'test-version'
            if path == '/api/metrics/search':
                return {'total': 1, 'metrics': [{'key': 'sqale_rating'}]}
            if path == '/api/measures/component':
                self.assertEqual(params['metricKeys'], 'sqale_rating')
                return {'component': {'measures': [{'metric': 'sqale_rating', 'value': '1.0'}]}}
            if path == '/api/qualitygates/project_status':
                return {'projectStatus': {'status': 'OK'}}
            if path == '/api/project_analyses/search':
                return {'analyses': [{'revision': 'historical-sha'}]}
            if path == '/api/settings/values':
                return {'settings': []}
            if path == '/api/components/tree':
                return {'components': [], 'paging': {'total': 0}}
            self.fail('Unexpected endpoint: ' + path)

        result = sonar.collect('http://localhost:9000', ['demo'], '', request=api)
        project = result['projects'][0]
        self.assertEqual(project['acceptance'], 'NOT_VERIFIED')
        self.assertEqual(project['measures']['component']['measures'][0]['value'], '1.0')
        self.assertNotIn('maintainabilityPercent', project)

    def test_url_must_not_embed_credentials(self):
        with self.assertRaises(ValueError):
            sonar.collect('http://token@example.test', [], '', request=lambda *args, **kwargs: None)


if __name__ == '__main__':
    unittest.main()
