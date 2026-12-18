# Algorithms

## Big O

Describe how resource use grows with input size. Big O gives an upper bound up to constant factors for large inputs. A loop over n items followed by another such loop takes Θ(n) time, while visiting every pair takes Θ(n²). Count work per iteration before counting loops.

[Oxford · Algorithms and Data Structures](https://www.cs.ox.ac.uk/teaching/courses/2024-2025/algorithms/)

## Binary search

Compare the target with the middle of a sorted range. Discard the half that cannot contain it, then repeat. Searching for 8 in [2,4,6,8,10] first discards everything through 6. Indexed lookup takes O(log n) comparisons. An unsorted list breaks the guarantee.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Hash tables

A hash function maps keys to buckets. Different keys can land together, so lookup must still compare keys. With a good distribution and controlled load, average lookup is O(1). A single long collision chain can cost O(n).

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Merge sort

Split the array in half, sort each half, then repeatedly take the smaller front value. Merging [2,9] and [3,7] yields [2,3,7,9]. Each level processes n elements and there are about log₂ n levels. A typical array implementation needs O(n) auxiliary space.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Quick sort

Partition around a pivot, then sort each side. Random pivots give expected O(n log n) time. Repeatedly choosing the smallest remaining item produces one empty partition and Θ(n²) total work. Three-way partitioning helps with many duplicates.

[Oxford · Algorithms and Data Structures](https://www.cs.ox.ac.uk/teaching/courses/2024-2025/algorithms/)

## Breadth-first search

Explore neighbors with a FIFO queue. Mark vertices when enqueuing them. If A connects to B and C, and C connects to D, D is discovered two edges from A. This finds minimum edge counts in O(V + E) with adjacency lists. Unequal edge costs change the problem.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Depth-first search

Follow one branch until it ends, then backtrack using a stack or recursion. Track visited nodes to avoid looping. A traversal of adjacency lists takes O(V + E). It can detect cycles with suitable state, but the first path found need not be shortest.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Dijkstra’s algorithm

Keep tentative distances, starting with zero at the source. Repeatedly finalize the closest unsettled vertex and relax outgoing edges. A direct cost of 7 can be improved by two hops costing 2 and 3. Negative edges invalidate the usual greedy guarantee.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Dynamic programming

Define a state, base cases and a recurrence. Cache overlapping subproblems or fill a table in dependency order. Fibonacci uses F(n)=F(n−1)+F(n−2). Keeping only the last two numbers uses constant slots and linear additions, although the numbers themselves grow.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Recursion

A function solves a smaller version of its own problem. A base case stops it. Factorial(3) becomes 3 × 2 × 1, with factorial(0)=1. Check both that the base case is correct and that every call moves toward it. Deep calls can exhaust the stack.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Heaps

A min-heap keeps each parent no larger than its children. The smallest item sits at the root, but siblings need not be sorted. Insert and remove-min take O(log n), while inspecting the minimum takes O(1). Useful for choosing the next task by priority.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Topological order

Order directed vertices so each prerequisite comes before its dependents. Repeatedly remove a vertex with no incoming edges and update its neighbors. If vertices remain but none are available, there is a cycle. Think of scheduling courses with prerequisites.

[MIT · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
