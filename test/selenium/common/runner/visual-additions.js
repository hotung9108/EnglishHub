import {cases as classCases,definitions as classDefinitions} from '../../cases/03-classes-members/uc008/visual-review.cases.js';
import {cases as listeningCases,definitions as listeningDefinitions} from '../../cases/05-attempts-submissions/uc019/visual-review.cases.js';
import {cases as teacherCases,definitions as teacherDefinitions} from '../../cases/02-users-permissions/uc006/visual-review.cases.js';
export const definitions=[...classDefinitions,...listeningDefinitions,...teacherDefinitions];
export const scenarios={...classCases,...listeningCases,...teacherCases};
export const caseFiles=Object.fromEntries(definitions.map(d=>[d.id,d.requirement==='UC006'?'cases/02-users-permissions/uc006/visual-review.cases.js':d.requirement==='UC008'?'cases/03-classes-members/uc008/visual-review.cases.js':'cases/05-attempts-submissions/uc019/visual-review.cases.js']));
