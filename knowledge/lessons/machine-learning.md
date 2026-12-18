# Machine learning

## Machine learning

AI covers systems that perform tasks such as planning or prediction. Machine learning fits patterns from data. Supervised learning learns from labeled examples, while unsupervised methods look for structure without those labels. Test with unseen examples to measure generalization.

[Google · Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

## Neural networks

Each layer combines inputs using weights and biases, then applies a transformation such as ReLU, which clips negative values to zero. Training adjusts the weights to reduce loss. Without nonlinearities, stacking ordinary linear layers still gives a linear map.

[Goodfellow, Bengio & Courville · Deep Learning](https://www.deeplearningbook.org/)

## Gradient descent

Move parameters a small distance opposite the loss gradient. For loss w², the gradient is 2w. Starting at 3 with a learning rate of 0.1 gives 2.4 after one step. A large step can overshoot and a tiny one can make training slow.

[Google · Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

## Backpropagation

Work backward through the computations, multiplying local derivatives and adding contributions from different paths. For y=2x and L=y², dL/dx=2y × 2. This computes gradients. An optimizer then decides how to update the weights.

[Goodfellow, Bengio & Courville · Deep Learning](https://www.deeplearningbook.org/)

## Adam optimizer

Track exponential moving averages of gradients and squared gradients. Correct the early bias toward zero and divide the first estimate by the square root of the second plus a small constant. This adapts step sizes by parameter. Learning rate still matters.

[Adam](https://arxiv.org/abs/1412.6980)

## Overfitting

A model can memorize training examples and fail on unseen data. A falling training loss alongside rising validation loss is a warning. Try early stopping, more representative examples or regularization. Keep the final test set separate from tuning.

[Google · Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

## Precision and recall

Precision asks what fraction of positive predictions are correct. Recall asks what fraction of actual positives were found. With 8 true positives, 2 false positives and 4 misses, precision is 8/10 and recall is 8/12. Choose thresholds based on the cost of each mistake.

[Google · Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

## Linear regression

Predict a continuous value as a weighted sum plus a bias. With price = 3 × units + 2, four units predict 14. Squared error penalizes large misses strongly. Inspect residuals for systematic mistakes before trusting extrapolation.

[Google · Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

## Logistic regression

Turn a weighted score z into a probability estimate with 1/(1+exp(−z)). A zero score maps to 0.5. A separate threshold converts probabilities into labels. Calibration and threshold selection answer different questions.

[Google · Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)

## Residual networks

A residual block adds its input to a learned transformation, y=x+F(x), when shapes match. Learning F close to zero preserves the input. The shortcut also creates a direct gradient path that helps train very deep networks.

[Deep Residual Learning](https://arxiv.org/abs/1512.03385)

## Diffusion models

Training adds controlled noise to examples and teaches a network to estimate how to reverse the corruption. Generation starts from noise and applies a sequence of denoising steps. A text-conditioned model can use a prompt to steer those steps.

[Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239)
