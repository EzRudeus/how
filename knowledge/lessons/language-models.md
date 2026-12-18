# Language models

## Language models

A causal language model converts text into tokens, computes scores for the next token and chooses one. It appends that token and repeats. Training adjusts parameters using examples. Ordinary chat changes the context, not the trained weights. Plausible continuations can be factually wrong.

[Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)

## Tokenization

Text is split into vocabulary entries that can be words, fragments, punctuation or bytes. Byte-pair encoding learns frequent adjacent merges. A rare word may require several tokens, so word count is an unreliable measure of context length.

[Neural Machine Translation of Rare Words](https://arxiv.org/abs/1508.07909)

## Embeddings

Map an item to a vector learned from data. Related words can occupy nearby regions because of their contexts. Cosine similarity compares directions rather than lengths. Similar vectors can still represent opposite claims about the same subject.

[Efficient Estimation of Word Representations](https://arxiv.org/abs/1301.3781)

## Self-attention

Each position produces a query, key and value. Compare queries with keys, scale by √dₖ, apply the attention mask and softmax, then take a weighted sum of values. Scores of [0,0] give equal weights. A causal mask hides future positions.

[Attention Is All You Need](https://arxiv.org/abs/1706.03762)

## Transformers

A transformer combines attention with position-wise feed-forward layers, residual paths and normalization. Position information helps distinguish word order. Multiple attention heads mix different relationships. Standard full attention compares every pair of positions, so score count grows quadratically with length.

[Attention Is All You Need](https://arxiv.org/abs/1706.03762)

## BERT

Mask selected tokens and train an encoder to reconstruct them using surrounding context. In “She deposited cash at the [MASK]”, words on both sides can inform a guess. Bidirectional representations are useful for tasks such as classification and span extraction.

[BERT](https://arxiv.org/abs/1810.04805)

## Temperature sampling

Divide token scores by a positive temperature before applying softmax. Lower values concentrate probability on high scores. Higher values flatten the distribution. With equal scores the probabilities remain equal. Sampling changes variety, not the truth of a statement. Try the AI sampling lesson below.

[Goodfellow, Bengio & Courville · Deep Learning](https://www.deeplearningbook.org/)

## Retrieval-augmented generation

Search a collection for relevant passages, place them alongside the question and generate an answer. A policy assistant could retrieve the exact refund rule. Check retrieval quality separately from answer quality. A plausible citation alone does not establish support.

[Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

## Dense retrieval

Encode questions and documents as vectors and rank passages by similarity. A bi-encoder lets you index passages ahead of time. Measure how often a correct passage appears among the top k results before blaming the answering model.

[Dense Passage Retrieval](https://arxiv.org/abs/2004.04906)

## Hallucinations

Fluent output can contain invented facts. Retrieve evidence, separate claims and compare each to its source. If the passage is unrelated, mark the claim unsupported. Test on questions with no answer in your library to see whether your system can abstain.

[Retrieval-Augmented Generation · Survey](https://arxiv.org/abs/2312.10997)

## Fine-tuning with LoRA

Freeze a weight matrix W and learn a low-rank update BA. For a 1000 × 1000 matrix at rank 8, the two factors use 16,000 trainable entries instead of a million. This reduces training costs but still requires examples and evaluation.

[LoRA](https://arxiv.org/abs/2106.09685)

## QLoRA

Store the frozen base model at low precision and train small LoRA adapters. Four bits per base weight cuts raw weight storage compared with sixteen bits, but scales, activations and training state also consume memory. Validate quality after compression.

[QLoRA](https://arxiv.org/abs/2305.14314)

## KV cache

During autoregressive generation, store earlier attention keys and values so the model can reuse them on the next step. This trades memory for computation. PagedAttention manages these tensors in blocks to reduce wasted space across requests.

[PagedAttention](https://arxiv.org/abs/2309.06180)

## Human feedback

One approach trains on demonstrations, collects preferences between responses and fits a reward model. A policy is then optimized using that signal. Human preferences can reward persuasive style, so factual correctness needs independent checks.

[InstructGPT](https://arxiv.org/abs/2203.02155)
