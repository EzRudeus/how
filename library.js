const sources = {
  oxford: [
    "Oxford · Algorithms and Data Structures",
    "https://www.cs.ox.ac.uk/teaching/courses/2024-2025/algorithms/",
  ],
  mit: [
    "MIT · Introduction to Algorithms",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/",
  ],
  google: [
    "Google · Machine Learning Crash Course",
    "https://developers.google.com/machine-learning/crash-course",
  ],
  dl: [
    "Goodfellow, Bengio & Courville · Deep Learning",
    "https://www.deeplearningbook.org/",
  ],
};
const papers = {
  1706.03762: "Attention Is All You Need",
  2005.11401: "Retrieval-Augmented Generation",
  2106.09685: "LoRA",
  2005.14165: "Language Models are Few-Shot Learners",
  1810.04805: "BERT",
  2006.11239: "Denoising Diffusion Probabilistic Models",
  2203.02155: "InstructGPT",
  "1412.6980": "Adam",
  1512.03385: "Deep Residual Learning",
  "2309.06180": "PagedAttention",
  1508.07909: "Neural Machine Translation of Rare Words",
  1301.3781: "Efficient Estimation of Word Representations",
  2210.03629: "ReAct",
  2211.10435: "Program-aided Language Models",
  2305.14314: "QLoRA",
  2312.10997: "Retrieval-Augmented Generation · Survey",
  2004.04906: "Dense Passage Retrieval",
};
for (const [id, title] of Object.entries(papers))
  sources[id] = [title, "https://arxiv.org/abs/" + id];
const groups = {
  Algorithms: [
    [
      "Big O",
      "complexity runtime asymptotic scaling",
      "Describe how resource use grows with input size. Big O gives an upper bound up to constant factors for large inputs. A loop over n items followed by another such loop takes Θ(n) time, while visiting every pair takes Θ(n²). Count work per iteration before counting loops.",
      "oxford",
    ],
    [
      "Binary search",
      "sorted array halving",
      "Compare the target with the middle of a sorted range. Discard the half that cannot contain it, then repeat. Searching for 8 in [2,4,6,8,10] first discards everything through 6. Indexed lookup takes O(log n) comparisons. An unsorted list breaks the guarantee.",
      "mit",
    ],
    [
      "Hash tables",
      "hashing hashmap dictionary collisions",
      "A hash function maps keys to buckets. Different keys can land together, so lookup must still compare keys. With a good distribution and controlled load, average lookup is O(1). A single long collision chain can cost O(n).",
      "mit",
    ],
    [
      "Merge sort",
      "sorting divide conquer",
      "Split the array in half, sort each half, then repeatedly take the smaller front value. Merging [2,9] and [3,7] yields [2,3,7,9]. Each level processes n elements and there are about log₂ n levels. A typical array implementation needs O(n) auxiliary space.",
      "mit",
    ],
    [
      "Quick sort",
      "quicksort sorting pivot partition",
      "Partition around a pivot, then sort each side. Random pivots give expected O(n log n) time. Repeatedly choosing the smallest remaining item produces one empty partition and Θ(n²) total work. Three-way partitioning helps with many duplicates.",
      "oxford",
    ],
    [
      "Breadth-first search",
      "bfs graph shortest unweighted queue",
      "Explore neighbors with a FIFO queue. Mark vertices when enqueuing them. If A connects to B and C, and C connects to D, D is discovered two edges from A. This finds minimum edge counts in O(V + E) with adjacency lists. Unequal edge costs change the problem.",
      "mit",
    ],
    [
      "Depth-first search",
      "dfs graph traversal stack",
      "Follow one branch until it ends, then backtrack using a stack or recursion. Track visited nodes to avoid looping. A traversal of adjacency lists takes O(V + E). It can detect cycles with suitable state, but the first path found need not be shortest.",
      "mit",
    ],
    [
      "Dijkstra’s algorithm",
      "dijkstra shortest path weighted graphs",
      "Keep tentative distances, starting with zero at the source. Repeatedly finalize the closest unsettled vertex and relax outgoing edges. A direct cost of 7 can be improved by two hops costing 2 and 3. Negative edges invalidate the usual greedy guarantee.",
      "mit",
    ],
    [
      "Dynamic programming",
      "dp memoization fibonacci subproblems",
      "Define a state, base cases and a recurrence. Cache overlapping subproblems or fill a table in dependency order. Fibonacci uses F(n)=F(n−1)+F(n−2). Keeping only the last two numbers uses constant slots and linear additions, although the numbers themselves grow.",
      "mit",
    ],
    [
      "Recursion",
      "recursive factorial base case",
      "A function solves a smaller version of its own problem. A base case stops it. Factorial(3) becomes 3 × 2 × 1, with factorial(0)=1. Check both that the base case is correct and that every call moves toward it. Deep calls can exhaust the stack.",
      "mit",
    ],
    [
      "Heaps",
      "priority queue heap",
      "A min-heap keeps each parent no larger than its children. The smallest item sits at the root, but siblings need not be sorted. Insert and remove-min take O(log n), while inspecting the minimum takes O(1). Useful for choosing the next task by priority.",
      "mit",
    ],
    [
      "Topological order",
      "topological sort dependency dag",
      "Order directed vertices so each prerequisite comes before its dependents. Repeatedly remove a vertex with no incoming edges and update its neighbors. If vertices remain but none are available, there is a cycle. Think of scheduling courses with prerequisites.",
      "mit",
    ],
  ],
  "Machine learning": [
    [
      "Machine learning",
      "ai artificial intelligence ml supervised unsupervised",
      "AI covers systems that perform tasks such as planning or prediction. Machine learning fits patterns from data. Supervised learning learns from labeled examples, while unsupervised methods look for structure without those labels. Test with unseen examples to measure generalization.",
      "google",
    ],
    [
      "Neural networks",
      "neurons deep learning layers activation",
      "Each layer combines inputs using weights and biases, then applies a transformation such as ReLU, which clips negative values to zero. Training adjusts the weights to reduce loss. Without nonlinearities, stacking ordinary linear layers still gives a linear map.",
      "dl",
    ],
    [
      "Gradient descent",
      "gradients optimization learning rate",
      "Move parameters a small distance opposite the loss gradient. For loss w², the gradient is 2w. Starting at 3 with a learning rate of 0.1 gives 2.4 after one step. A large step can overshoot and a tiny one can make training slow.",
      "google",
    ],
    [
      "Backpropagation",
      "backprop chain rule derivatives",
      "Work backward through the computations, multiplying local derivatives and adding contributions from different paths. For y=2x and L=y², dL/dx=2y × 2. This computes gradients. An optimizer then decides how to update the weights.",
      "dl",
    ],
    [
      "Adam optimizer",
      "adam momentum optimization",
      "Track exponential moving averages of gradients and squared gradients. Correct the early bias toward zero and divide the first estimate by the square root of the second plus a small constant. This adapts step sizes by parameter. Learning rate still matters.",
      "1412.6980",
    ],
    [
      "Overfitting",
      "generalization regularization validation train test",
      "A model can memorize training examples and fail on unseen data. A falling training loss alongside rising validation loss is a warning. Try early stopping, more representative examples or regularization. Keep the final test set separate from tuning.",
      "google",
    ],
    [
      "Precision and recall",
      "classification f1 metrics accuracy",
      "Precision asks what fraction of positive predictions are correct. Recall asks what fraction of actual positives were found. With 8 true positives, 2 false positives and 4 misses, precision is 8/10 and recall is 8/12. Choose thresholds based on the cost of each mistake.",
      "google",
    ],
    [
      "Linear regression",
      "regression slope intercept",
      "Predict a continuous value as a weighted sum plus a bias. With price = 3 × units + 2, four units predict 14. Squared error penalizes large misses strongly. Inspect residuals for systematic mistakes before trusting extrapolation.",
      "google",
    ],
    [
      "Logistic regression",
      "sigmoid classification probability",
      "Turn a weighted score z into a probability estimate with 1/(1+exp(−z)). A zero score maps to 0.5. A separate threshold converts probabilities into labels. Calibration and threshold selection answer different questions.",
      "google",
    ],
    [
      "Residual networks",
      "resnet skip connection cnn",
      "A residual block adds its input to a learned transformation, y=x+F(x), when shapes match. Learning F close to zero preserves the input. The shortcut also creates a direct gradient path that helps train very deep networks.",
      "1512.03385",
    ],
    [
      "Diffusion models",
      "image generation denoising noise",
      "Training adds controlled noise to examples and teaches a network to estimate how to reverse the corruption. Generation starts from noise and applies a sequence of denoising steps. A text-conditioned model can use a prompt to steer those steps.",
      "2006.11239",
    ],
  ],
  "Language models": [
    [
      "Language models",
      "llm llms gpt gpts chatgpt predict next word generative ai",
      "A causal language model converts text into tokens, computes scores for the next token and chooses one. It appends that token and repeats. Training adjusts parameters using examples. Ordinary chat changes the context, not the trained weights. Plausible continuations can be factually wrong.",
      "2005.14165",
    ],
    [
      "Tokenization",
      "token tokenizer bpe subword",
      "Text is split into vocabulary entries that can be words, fragments, punctuation or bytes. Byte-pair encoding learns frequent adjacent merges. A rare word may require several tokens, so word count is an unreliable measure of context length.",
      "1508.07909",
    ],
    [
      "Embeddings",
      "vectors similarity semantic embedding",
      "Map an item to a vector learned from data. Related words can occupy nearby regions because of their contexts. Cosine similarity compares directions rather than lengths. Similar vectors can still represent opposite claims about the same subject.",
      "1301.3781",
    ],
    [
      "Self-attention",
      "attention query key value qkv",
      "Each position produces a query, key and value. Compare queries with keys, scale by √dₖ, apply the attention mask and softmax, then take a weighted sum of values. Scores of [0,0] give equal weights. A causal mask hides future positions.",
      "1706.03762",
    ],
    [
      "Transformers",
      "transformer architecture heads encoder decoder",
      "A transformer combines attention with position-wise feed-forward layers, residual paths and normalization. Position information helps distinguish word order. Multiple attention heads mix different relationships. Standard full attention compares every pair of positions, so score count grows quadratically with length.",
      "1706.03762",
    ],
    [
      "BERT",
      "masked bidirectional encoder",
      "Mask selected tokens and train an encoder to reconstruct them using surrounding context. In “She deposited cash at the [MASK]”, words on both sides can inform a guess. Bidirectional representations are useful for tasks such as classification and span extraction.",
      "1810.04805",
    ],
    [
      "Temperature sampling",
      "temperature softmax sampling randomness",
      "Divide token scores by a positive temperature before applying softmax. Lower values concentrate probability on high scores. Higher values flatten the distribution. With equal scores the probabilities remain equal. Sampling changes variety, not the truth of a statement. Try the AI sampling lesson below.",
      "dl",
    ],
    [
      "Retrieval-augmented generation",
      "rag retrieval augmented grounding hallucination sources",
      "Search a collection for relevant passages, place them alongside the question and generate an answer. A policy assistant could retrieve the exact refund rule. Check retrieval quality separately from answer quality. A plausible citation alone does not establish support.",
      "2005.11401",
    ],
    [
      "Dense retrieval",
      "vector search semantic retrieval dpr",
      "Encode questions and documents as vectors and rank passages by similarity. A bi-encoder lets you index passages ahead of time. Measure how often a correct passage appears among the top k results before blaming the answering model.",
      "2004.04906",
    ],
    [
      "Hallucinations",
      "hallucinations facts citations verification",
      "Fluent output can contain invented facts. Retrieve evidence, separate claims and compare each to its source. If the passage is unrelated, mark the claim unsupported. Test on questions with no answer in your library to see whether your system can abstain.",
      "2312.10997",
    ],
    [
      "Fine-tuning with LoRA",
      "lora fine tuning finetuning adapters rank",
      "Freeze a weight matrix W and learn a low-rank update BA. For a 1000 × 1000 matrix at rank 8, the two factors use 16,000 trainable entries instead of a million. This reduces training costs but still requires examples and evaluation.",
      "2106.09685",
    ],
    [
      "QLoRA",
      "qlora quantization quantized 4bit",
      "Store the frozen base model at low precision and train small LoRA adapters. Four bits per base weight cuts raw weight storage compared with sixteen bits, but scales, activations and training state also consume memory. Validate quality after compression.",
      "2305.14314",
    ],
    [
      "KV cache",
      "kv cache inference latency memory",
      "During autoregressive generation, store earlier attention keys and values so the model can reuse them on the next step. This trades memory for computation. PagedAttention manages these tensors in blocks to reduce wasted space across requests.",
      "2309.06180",
    ],
    [
      "Human feedback",
      "rlhf alignment reward instruction tuning",
      "One approach trains on demonstrations, collects preferences between responses and fits a reward model. A policy is then optimized using that signal. Human preferences can reward persuasive style, so factual correctness needs independent checks.",
      "2203.02155",
    ],
  ],
  Prompting: [
    [
      "Prompt design",
      "prompt engineering prompting instructions prompts",
      "Describe the task, provide relevant context and specify a checkable output. Instead of “teach sorting”, try “Trace merge sort on [4,1,3,2] and show each merge in a table.” Compare outputs on the same inputs and change one instruction at a time.",
      "2005.14165",
    ],
    [
      "Few-shot learning",
      "few shot zero examples in context learning",
      "Demonstrate the desired mapping in the prompt. For sentiment, provide “loved it → positive” and “broken → negative”, then ask for a new label. Include a boundary case. This conditions the response without training new weights.",
      "2005.14165",
    ],
    [
      "Tool-using agents",
      "agents tools react agent",
      "A model can propose an action, receive an observation and update its next step. A travel assistant might request a schedule, inspect the result and compare routes. Real tools need permission checks, validated arguments and stopping conditions.",
      "2210.03629",
    ],
    [
      "Program-aided reasoning",
      "pal arithmetic calculator math program",
      "Translate a problem into a small program and use an interpreter for exact operations. For example, calculate a total in integer cents. Verify the translation as well as the result. This chat displays code as text and never executes generated programs.",
      "2211.10435",
    ],
  ],
};
export const library = Object.entries(groups).flatMap(([group, rows]) =>
  rows.map(([title, keywords, body, ref]) => ({
    group,
    title,
    keywords,
    body,
    source: sources[ref],
  })),
);

function filterText(text) {
  return text
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/\b-\b/g, " ")
    .replace(/\s+/g, " ");
}

export function filterLibrary(input, group) {
  const query = input.trim().toLowerCase();
  const normalized = filterText(query);
  return library.filter(
    (entry) =>
      (!group || entry.group === group) &&
      [entry.title, entry.keywords, entry.body].some(
        (field) =>
          field.toLowerCase().includes(query) ||
          filterText(field).includes(normalized),
      ),
  );
}

function words(input) {
  return input.toLowerCase().replace(/['’]s\b/g, "").match(/[a-z0-9]+/g) || [];
}
const omit = new Set(
  "a an the my your how why what is do i explain of it in to for with can you on which where have was does and or did this are me please by as give examples from work working works about one answer word words question simple example show example using use again here guide help please step steps make create need want model models data".split(
    " ",
  ),
);
const normalize = (w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w);
const terms = (input) =>
  new Set(
    words(input)
      .filter((w) => !omit.has(w))
      .map(normalize),
  );
const index = library.map((entry) => ({
  entry,
  title: terms(entry.title),
  keys: terms(entry.keywords),
  body: terms(entry.body),
}));
export function search(input) {
  const tokens = terms(input);
  if (/\bnext words?\b/i.test(input)) tokens.add("llm");
  const matches = [];
  for (const { entry, title, keys, body } of index) {
    let score = 0,
      hits = 0;
    for (const word of tokens) {
      if (title.has(word)) {
        score += 5;
        hits++;
      } else if (keys.has(word)) {
        score += 3;
        hits++;
      } else if (body.has(word)) score += 0.4;
    }
    if (hits === 0) continue;
    // A broad secondary keyword alone is weak evidence for a paper.
    if (
      hits === 1 &&
      score < 5 &&
      tokens.size > 3 &&
      ![...tokens].some((w) => keys.has(w) && /^[a-z]{2,4}$/.test(w))
    )
      continue;
    if (input.toLowerCase().includes(entry.title.toLowerCase())) score += 12;
    if ([...title].every((w) => tokens.has(w))) score += 4;
    matches.push({ entry, score });
  }
  matches.sort((a, b) => b.score - a.score);
  return matches
    .filter((item) => item.score >= matches[0].score * 0.4)
    .map((item) => item.entry);
}
