// The word list: plain, common English words, 3 to 8 letters. A submitted word counts only
// when it is in this list, so every word here is one a player can fairly be expected to know.
// Grouped by first letter so the chain rule (each word must start with the last letter of the
// previous word) always has somewhere to go.

export const WORDS = [
  // A
  'able', 'about', 'above', 'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'ale', 'all',
  'also', 'and', 'ant', 'any', 'ape', 'apple', 'area', 'arm', 'art', 'ash', 'ask', 'ate',
  'aunt', 'away', 'axe',
  // B
  'back', 'bad', 'bag', 'ball', 'band', 'bank', 'bar', 'bare', 'bark', 'base', 'bath', 'bat',
  'bay', 'beak', 'bear', 'beat', 'bed', 'bee', 'beef', 'beer', 'bell', 'belt', 'bend', 'best',
  'bet', 'big', 'bike', 'bill', 'bird', 'birth', 'bit', 'bite', 'black', 'blade', 'blame',
  'blank', 'blast', 'blind', 'block', 'blood', 'blow', 'blue', 'board', 'boat', 'body', 'bold',
  'bolt', 'bomb', 'bond', 'bone', 'book', 'boot', 'born', 'boss', 'both', 'bow', 'box', 'boy',
  'brain', 'brave', 'bread', 'break', 'breath', 'brick', 'bridge', 'bright', 'bring', 'broad',
  'broke', 'brook', 'broom', 'brother', 'brown', 'brush', 'bubble', 'buck', 'build', 'bump',
  'bun', 'burn', 'burst', 'bury', 'bus', 'busy', 'but', 'buy', 'by',
  // C
  'cab', 'cage', 'cake', 'call', 'calm', 'came', 'camp', 'can', 'cap', 'car', 'card', 'care',
  'carry', 'cart', 'case', 'cash', 'cat', 'catch', 'cause', 'cell', 'cent', 'chain', 'chair',
  'chance', 'change', 'charge', 'charm', 'chart', 'chase', 'chat', 'cheap', 'check', 'cheek',
  'cheese', 'chest', 'chick', 'chief', 'child', 'chill', 'chin', 'chip', 'choice', 'choose',
  'chop', 'chose', 'church', 'circle', 'city', 'claim', 'clap', 'class', 'claw', 'clay',
  'clean', 'clear', 'clerk', 'clever', 'click', 'cliff', 'climb', 'clock', 'close', 'cloth',
  'cloud', 'club', 'clue', 'coach', 'coal', 'coast', 'coat', 'code', 'coffee', 'coin', 'cold',
  'collar', 'collect', 'color', 'comb', 'come', 'comic', 'cook', 'cool', 'cope', 'copy', 'cord',
  'core', 'corn', 'cost', 'cot', 'couch', 'could', 'count', 'course', 'court', 'cover', 'cow',
  'crack', 'craft', 'crash', 'crawl', 'crazy', 'cream', 'create', 'crew', 'crib', 'crime',
  'crisp', 'cross', 'crowd', 'crown', 'cruel', 'crush', 'cry', 'cup', 'cure', 'curly', 'cut',
  // D
  'dad', 'daily', 'dairy', 'dance', 'danger', 'dark', 'date', 'dawn', 'day', 'dead', 'deal',
  'dear', 'death', 'deep', 'deer', 'defeat', 'den', 'dent', 'deny', 'desk', 'dew', 'dial',
  'dice', 'did', 'die', 'diet', 'dig', 'dim', 'dine', 'dip', 'dirt', 'dish', 'dive', 'do',
  'dock', 'doctor', 'does', 'dog', 'doll', 'door', 'dot', 'double', 'doubt', 'down', 'dozen',
  'drag', 'draw', 'dream', 'dress', 'drew', 'dried', 'drift', 'drill', 'drink', 'drive',
  'drop', 'drove', 'drum', 'dry', 'duck', 'due', 'dug', 'dull', 'dust', 'duty',
  // E
  'each', 'eager', 'eagle', 'ear', 'early', 'earn', 'earth', 'east', 'easy', 'eat', 'edge',
  'egg', 'eight', 'either', 'elbow', 'elder', 'elect', 'eleven', 'else', 'empty', 'end',
  'enemy', 'energy', 'engine', 'enjoy', 'enough', 'enter', 'entry', 'equal', 'error', 'escape',
  'even', 'evening', 'event', 'ever', 'every', 'exact', 'except', 'excuse', 'eye',
  // F
  'face', 'fact', 'fail', 'fair', 'faith', 'fall', 'false', 'fame', 'family', 'fan', 'far',
  'farm', 'fast', 'fat', 'fate', 'fear', 'feast', 'feed', 'feel', 'feet', 'fell', 'felt',
  'fence', 'few', 'field', 'fierce', 'fight', 'figure', 'fill', 'film', 'final', 'find',
  'fine', 'finger', 'finish', 'fire', 'firm', 'first', 'fish', 'fit', 'five', 'fix', 'flag',
  'flame', 'flash', 'flat', 'fled', 'flew', 'flight', 'float', 'flood', 'floor', 'flour',
  'flow', 'flower', 'fly', 'foam', 'fog', 'fold', 'folk', 'follow', 'food', 'fool', 'foot',
  'for', 'force', 'forest', 'forget', 'fork', 'form', 'fort', 'forth', 'found', 'four', 'fox',
  'frame', 'free', 'freeze', 'fresh', 'friend', 'frog', 'from', 'front', 'frost', 'fruit',
  'fuel', 'full', 'fun', 'funny', 'fur',
  // G
  'gain', 'game', 'gap', 'garden', 'gas', 'gate', 'gather', 'gave', 'gay', 'gaze', 'gear',
  'gem', 'gentle', 'get', 'gift', 'girl', 'give', 'glad', 'glass', 'gleam', 'glide', 'globe',
  'gloom', 'glory', 'glove', 'glow', 'go', 'goal', 'goat', 'god', 'gold', 'gone', 'good',
  'goose', 'got', 'grab', 'grade', 'grain', 'grand', 'grant', 'grape', 'graph', 'grasp',
  'grass', 'grave', 'gray', 'great', 'green', 'greet', 'grew', 'grid', 'grief', 'grin',
  'grind', 'grip', 'groan', 'ground', 'group', 'grow', 'guard', 'guess', 'guest', 'guide',
  'gulf', 'gum', 'gun', 'gut', 'guy',
  // H
  'habit', 'had', 'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happy', 'hard', 'harm',
  'harp', 'has', 'hat', 'hate', 'have', 'hawk', 'hay', 'he', 'head', 'heal', 'health',
  'hear', 'heard', 'heart', 'heat', 'heavy', 'held', 'hell', 'hello', 'help', 'hen', 'her',
  'herd', 'here', 'hero', 'hers', 'hey', 'hid', 'hide', 'high', 'hill', 'him', 'hint', 'hip',
  'his', 'hit', 'hobby', 'hold', 'hole', 'holiday', 'hollow', 'holy', 'home', 'honest',
  'honor', 'hook', 'hope', 'horn', 'horse', 'host', 'hot', 'hotel', 'hour', 'house', 'how',
  'huge', 'hunt', 'hurry', 'hurt', 'hut',
  // I
  'ice', 'icon', 'idea', 'idle', 'if', 'ill', 'image', 'in', 'inch', 'ink', 'inn', 'input',
  'into', 'iron', 'is', 'island', 'it', 'item', 'its',
  // J
  'jail', 'jam', 'jar', 'jaw', 'jazz', 'jeans', 'jet', 'job', 'join', 'joke', 'joy', 'judge',
  'juice', 'jump', 'june', 'just',
  // K
  'keen', 'keep', 'kept', 'key', 'kick', 'kid', 'kill', 'kind', 'king', 'kiss', 'kit',
  'kitchen', 'knee', 'knew', 'knife', 'knight', 'knit', 'knock', 'knot', 'know',
  // L
  'lab', 'lace', 'lack', 'ladder', 'lady', 'lake', 'lamp', 'land', 'lane', 'lap', 'large',
  'last', 'late', 'laugh', 'law', 'lawn', 'lay', 'lazy', 'lead', 'leaf', 'leak', 'lean',
  'learn', 'least', 'leather', 'leave', 'led', 'left', 'leg', 'lend', 'length', 'less',
  'lesson', 'let', 'letter', 'level', 'lid', 'lie', 'life', 'lift', 'light', 'like', 'lime',
  'limit', 'line', 'link', 'lion', 'lip', 'list', 'listen', 'lit', 'little', 'live', 'load',
  'loan', 'lock', 'log', 'lone', 'long', 'look', 'loose', 'lord', 'lose', 'loss', 'lost',
  'lot', 'loud', 'love', 'low', 'luck', 'lunch',
  // M
  'mad', 'made', 'magic', 'mail', 'main', 'major', 'make', 'male', 'mall', 'man', 'many',
  'map', 'march', 'mark', 'market', 'marry', 'mask', 'mass', 'mast', 'mat', 'match', 'mate',
  'math', 'matter', 'may', 'maybe', 'meal', 'mean', 'meant', 'meat', 'meet', 'melt', 'member',
  'men', 'mend', 'mental', 'menu', 'mere', 'mess', 'met', 'metal', 'meter', 'middle', 'might',
  'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'mint', 'minute', 'mirror', 'miss', 'mist',
  'mix', 'mode', 'model', 'modern', 'mom', 'moment', 'money', 'month', 'mood', 'moon', 'more',
  'morning', 'most', 'mother', 'motion', 'motor', 'mount', 'mouse', 'mouth', 'move', 'movie',
  'much', 'mud', 'mug', 'mule', 'music', 'must', 'my',
  // N
  'nail', 'name', 'nap', 'narrow', 'nation', 'native', 'near', 'neat', 'neck', 'need', 'neglect',
  'neighbor', 'neither', 'nest', 'net', 'never', 'new', 'news', 'next', 'nice', 'nickel',
  'night', 'nine', 'no', 'noble', 'nod', 'noise', 'none', 'noon', 'nor', 'north', 'nose',
  'not', 'note', 'notice', 'noun', 'novel', 'now', 'number', 'nurse', 'nut',
  // O
  'oak', 'oar', 'oat', 'obey', 'object', 'ocean', 'odd', 'of', 'off', 'offer', 'office',
  'often', 'oh', 'oil', 'old', 'on', 'once', 'one', 'only', 'onto', 'open', 'opera', 'or',
  'oral', 'orange', 'orbit', 'order', 'organ', 'other', 'ought', 'our', 'out', 'outer', 'oven',
  'over', 'owe', 'owl', 'own', 'ox',
  // P
  'pace', 'pack', 'page', 'paid', 'pain', 'paint', 'pair', 'pal', 'pale', 'pan', 'panel',
  'panic', 'paper', 'park', 'part', 'party', 'pass', 'past', 'path', 'paw', 'pay', 'peace',
  'peach', 'peak', 'pear', 'pen', 'pencil', 'penny', 'people', 'pepper', 'per', 'perfect',
  'pet', 'phone', 'photo', 'phrase', 'pick', 'picnic', 'picture', 'pie', 'piece', 'pig',
  'pile', 'pilot', 'pin', 'pine', 'pink', 'pint', 'pipe', 'pit', 'pitch', 'pity', 'place',
  'plain', 'plan', 'plane', 'planet', 'plant', 'plate', 'play', 'please', 'plenty', 'plot',
  'plug', 'plum', 'plus', 'pocket', 'poem', 'poet', 'point', 'pole', 'police', 'pond', 'pool',
  'poor', 'pop', 'port', 'pose', 'post', 'pot', 'pound', 'pour', 'powder', 'power', 'praise',
  'pray', 'press', 'pretty', 'price', 'pride', 'priest', 'prime', 'print', 'prior', 'prize',
  'proud', 'prove', 'pull', 'pump', 'pupil', 'pure', 'purple', 'purpose', 'push', 'put',
  // Q
  'queen', 'quick', 'quiet', 'quite', 'quiz',
  // R
  'race', 'rack', 'radio', 'rag', 'rage', 'rain', 'raise', 'rally', 'ran', 'range', 'rank',
  'rapid', 'rare', 'rat', 'rate', 'rather', 'raw', 'ray', 'reach', 'read', 'ready', 'real',
  'realm', 'rear', 'reason', 'rebel', 'recall', 'recent', 'reckon', 'record', 'red', 'reed',
  'refer', 'reform', 'refuse', 'regard', 'region', 'regret', 'regular', 'reign', 'reject',
  'relate', 'relax', 'relay', 'release', 'relief', 'rely', 'remain', 'remark', 'remedy',
  'remember', 'remind', 'remote', 'remove', 'rent', 'repair', 'repeat', 'reply', 'report',
  'rescue', 'resist', 'resort', 'rest', 'result', 'retire', 'return', 'reveal', 'review',
  'reward', 'rhyme', 'rice', 'rich', 'ride', 'ridge', 'right', 'ring', 'ripe', 'rise', 'risk',
  'river', 'road', 'roar', 'roast', 'robe', 'rock', 'rocket', 'rod', 'role', 'roll', 'roof',
  'room', 'root', 'rope', 'rose', 'rough', 'round', 'route', 'row', 'royal', 'rub', 'rude',
  'rug', 'rule', 'run', 'rural', 'rush', 'rust',
  // S
  'sad', 'safe', 'said', 'sail', 'sale', 'salt', 'same', 'sand', 'sang', 'sap', 'sat',
  'save', 'saw', 'say', 'scale', 'scan', 'scare', 'scene', 'school', 'science', 'scope',
  'score', 'scout', 'scrap', 'scream', 'screen', 'sea', 'seal', 'search', 'season', 'seat',
  'second', 'secret', 'section', 'secure', 'see', 'seed', 'seek', 'seem', 'seen', 'seize',
  'select', 'sell', 'send', 'sense', 'sent', 'serve', 'set', 'settle', 'seven', 'several',
  'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'she', 'sheep',
  'sheet', 'shelf', 'shell', 'shield', 'shift', 'shine', 'ship', 'shirt', 'shock', 'shoe',
  'shook', 'shore', 'short', 'shot', 'should', 'shout', 'show', 'shower', 'shut', 'sick',
  'side', 'sigh', 'sight', 'sign', 'signal', 'silence', 'silk', 'silly', 'silver', 'simple',
  'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site', 'six', 'size', 'skate',
  'skill', 'skin', 'skirt', 'sky', 'sleep', 'slice', 'slide', 'slight', 'slim', 'slip',
  'slope', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake', 'snap',
  'snow', 'so', 'soap', 'soccer', 'social', 'sock', 'soft', 'soil', 'solar', 'sold', 'sole',
  'solid', 'solve', 'some', 'son', 'song', 'soon', 'sore', 'sort', 'soul', 'sound', 'soup',
  'source', 'south', 'space', 'spare', 'spark', 'speak', 'special', 'speech', 'speed', 'spell',
  'spend', 'spent', 'spill', 'spin', 'spirit', 'spite', 'split', 'spoke', 'spoon', 'sport',
  'spot', 'spray', 'spread', 'spring', 'square', 'stable', 'staff', 'stage', 'stair', 'stamp',
  'stand', 'star', 'stare', 'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal',
  'steam', 'steel', 'steep', 'steer', 'stem', 'step', 'stick', 'still', 'sting', 'stir',
  'stock', 'stomach', 'stone', 'stood', 'stop', 'store', 'storm', 'story', 'stove', 'straight',
  'strange', 'strap', 'straw', 'stream', 'street', 'stress', 'stretch', 'strict', 'strike',
  'string', 'strip', 'stripe', 'stroke', 'strong', 'struck', 'study', 'stuff', 'stupid',
  'style', 'subject', 'such', 'sudden', 'suffer', 'sugar', 'suit', 'summer', 'sun', 'supper',
  'supply', 'sure', 'surface', 'surprise', 'surround', 'survey', 'sweet', 'swim', 'swing',
  'switch', 'sword', 'symbol', 'system',
  // T
  'table', 'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tap', 'tape', 'target', 'task',
  'taste', 'tax', 'tea', 'teach', 'team', 'tear', 'tell', 'temper', 'ten', 'tend', 'tent',
  'term', 'test', 'text', 'than', 'thank', 'that', 'the', 'their', 'them', 'then', 'there',
  'these', 'they', 'thick', 'thin', 'thing', 'think', 'third', 'this', 'thorough', 'those',
  'though', 'thought', 'thread', 'three', 'throat', 'through', 'throw', 'thumb', 'thus',
  'ticket', 'tide', 'tie', 'tiger', 'tight', 'tile', 'till', 'time', 'tin', 'tiny', 'tip',
  'tire', 'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet', 'told', 'tomato',
  'tomorrow', 'ton', 'tone', 'tongue', 'tonight', 'too', 'took', 'tool', 'tooth', 'top',
  'topic', 'total', 'touch', 'tough', 'tour', 'toward', 'tower', 'town', 'toy', 'trace',
  'track', 'trade', 'train', 'trap', 'travel', 'tray', 'treat', 'tree', 'trend', 'trial',
  'tribe', 'trick', 'tried', 'trip', 'troop', 'trouble', 'truck', 'true', 'trunk', 'trust',
  'truth', 'try', 'tube', 'tune', 'turn', 'twelve', 'twenty', 'twice', 'twin', 'two', 'type',
  // U
  'ugly', 'uncle', 'under', 'unit', 'until', 'up', 'upon', 'upper', 'upset', 'urban', 'urge',
  'us', 'use', 'used', 'useful', 'usual',
  // V
  'vain', 'valley', 'value', 'van', 'various', 'vast', 'verb', 'very', 'vest', 'vet', 'via',
  'victim', 'video', 'view', 'village', 'vine', 'violin', 'visit', 'voice', 'vote',
  // W
  'wage', 'wait', 'wake', 'walk', 'wall', 'want', 'war', 'warm', 'warn', 'wash', 'waste',
  'watch', 'water', 'wave', 'way', 'we', 'weak', 'wealth', 'wear', 'weather', 'web', 'wed',
  'week', 'weep', 'weigh', 'weird', 'welcome', 'well', 'went', 'were', 'west', 'wet', 'what',
  'wheel', 'when', 'where', 'which', 'while', 'whisper', 'white', 'who', 'whole', 'whom',
  'whose', 'why', 'wide', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine', 'wing',
  'winner', 'winter', 'wipe', 'wire', 'wise', 'wish', 'with', 'within', 'without', 'wolf',
  'woman', 'women', 'wonder', 'wood', 'wool', 'word', 'work', 'world', 'worry', 'worth',
  'would', 'wound', 'wrap', 'wreck', 'wrist', 'write', 'wrong',
  // X
  'xray',
  // Y
  'yard', 'year', 'yell', 'yellow', 'yes', 'yet', 'yield', 'you', 'young', 'your',
  // Z
  'zebra', 'zero', 'zone', 'zoo',
];

/** Fast lookup for submitted words. */
export const WORD_SET = new Set(WORDS);

/** The vowels, for tile colouring. */
export const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

/**
 * How often each letter rains down, as a weight. Common letters fall more often; the chain
 * letter (the letter the next word must start with) gets a boost in world.js so the chain
 * never stalls for want of one letter.
 */
export const LETTER_WEIGHTS = {
  A: 8, B: 2, C: 3, D: 4, E: 12, F: 2, G: 2, H: 6, I: 7, J: 1, K: 1, L: 4, M: 3,
  N: 7, O: 8, P: 2, Q: 1, R: 6, S: 6, T: 9, U: 3, V: 1, W: 2, X: 1, Y: 2, Z: 1,
};

/** Extra weight for the letter the chain needs next. */
export const CHAIN_LETTER_BOOST = 8;
