const text = value => typeof value === "string" && value.trim() !== "";
const list = (value, predicate) => Array.isArray(value) && value.length > 0 && value.every(predicate);
const strings = values => list(values, text) && new Set(values).size === values.length;
const secure = value => text(value) && URL.canParse(value) && new URL(value).protocol === "https:";

export function validProject(project) {
  if (!project || !text(project.id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.id)) return false;
  const { name, type, description, stack, architecture, source, academic, event, eventUrl } = project;
  const step = value => text(value?.name) && text(value.detail);
  return [name, type, description, project.note].every(text) &&
    strings(stack) && (strings(architecture) || list(architecture, step)) &&
    (academic === true || secure(source)) &&
    [source, project.live, eventUrl, project.results].every(url => url == null || secure(url)) &&
    (!event || (text(event) && secure(eventUrl))) &&
    [project.evidence, project.descriptor].every(value => value == null || text(value));
}

export function validStudy(study) {
  if (!study || ![study.title, study.summary, study.problem, study.choice, study.prompt].every(text)) return false;
  return list(study.choices, option => Array.isArray(option) && option.length === 3 && option.every(text)) &&
    strings(study.choices.map(option => option[0]));
}
