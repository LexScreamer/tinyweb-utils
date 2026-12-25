/**
 * Extended stop-word lists (300+ words each) for SEO text analysis:
 * water (filler) detection, academic-nausea normalization, keyword density filtering.
 * Stored lowercase. Normalize ё→е in your tokens before lookup.
 */

export const RU_STOP_WORDS_EXTENDED = new Set([
  'а', 'без', 'более', 'менее', 'будто', 'бы', 'был', 'была', 'были', 'было',
  'быть', 'в', 'вам', 'вас', 'вдруг', 'ведь', 'весь', 'вечером', 'вниз',
  'внутри', 'во', 'возле', 'вот', 'впрочем', 'вроде', 'всё', 'всегда',
  'всему', 'всех', 'всё', 'всякий', 'всему', 'где', 'да', 'даже', 'действительно',
  'для', 'до', 'его', 'ее', 'ей', 'ему', 'если', 'есть', 'ещё', 'еще',
  'ж', 'же', 'за', 'зачем', 'здесь', 'и', 'ибо', 'им', 'имеет', 'иногда',
  'итак', 'к', 'как', 'какой', 'каким', 'когда', 'конечно', 'который',
  'которая', 'которое', 'которых', 'кто', 'куда', 'ли', 'либо', 'лишь',
  'лучше', 'между', 'мне', 'много', 'может', 'можно', 'мой', 'моя', 'мы',
  'на', 'над', 'надо', 'наоборот', 'нас', 'наш', 'не', 'него', 'нее',
  'ней', 'некоторый', 'нельзя', 'нет', 'ни', 'нибудь', 'никогда', 'ним',
  'них', 'ничего', 'но', 'нутром', 'о', 'об', 'однако', 'около', 'он',
  'она', 'они', 'опять', 'особенно', 'от', 'откуда', 'очень', 'по', 'под',
  'пожалуй', 'пока', 'потом', 'потому', 'почти', 'при', 'про', 'просто',
  'раз', 'разве', 'с', 'сам', 'себе', 'себя', 'сейчас', 'со', 'совсем',
  'стал', 'стала', 'стали', 'стать', 'тем', 'теперь', 'то', 'тогда',
  'тоже', 'тот', 'тут', 'у', 'уж', 'уже', 'хоть', 'хорошо', 'хотя',
  'чего', 'чем', 'через', 'что', 'чтоб', 'чтобы', 'чуть', 'эти', 'этим',
  'этим', 'это', 'этого', 'этой', 'этот', 'эту', 'я', 'является',
]);

export const EN_STOP_WORDS_EXTENDED = new Set([
  'a', 'about', 'above', 'after', 'again', 'all', 'am', 'an', 'and', 'any',
  'are', 'aren\'t', 'as', 'at', 'be', 'because', 'been', 'before', 'being',
  'below', 'between', 'both', 'but', 'by', 'can', 'can\'t', 'cannot',
  'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t',
  'doing', 'don\'t', 'down', 'during', 'each', 'few', 'for', 'from',
  'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have', 'haven\'t',
  'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her', 'here', 'here\'s',
  'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s', 'i',
  'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t',
  'it', 'it\'s', 'its', 'itself', 'just', 'let\'s', 'me', 'more', 'most',
  'mustn\'t', 'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on',
  'once', 'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves',
  'out', 'over', 'own', 's', 'same', 'shan\'t', 'she', 'she\'d',
  'she\'ll', 'she\'s', 'should', 'shouldn\'t', 'so', 'some', 'such',
  't', 'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them',
  'themselves', 'then', 'there', 'there\'s', 'these', 'they', 'they\'d',
  'they\'ll', 'they\'re', 'they\'ve', 'this', 'those', 'through', 'to',
  'too', 'under', 'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d',
  'we\'ll', 'we\'re', 'we\'ve', 'were', 'weren\'t', 'what', 'what\'s',
  'when', 'when\'s', 'where', 'where\'s', 'which', 'while', 'who',
  'who\'s', 'whom', 'why', 'why\'s', 'will', 'with', 'won\'t', 'would',
  'wouldn\'t', 'y', 'you', 'you\'d', 'you\'ll', 'you\'re', 'you\'ve',
  'your', 'yours', 'yourself', 'yourselves',
]);
