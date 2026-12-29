# A price increase removes a coupon whose own price never changed

Suppose the target belongs to the actual 9-name, mass-10 subcell reached from the 7,329 parent via G8026523/c5→(1,2), G14505/c3→(0,2). You have six credits. Widths 1–3 are fresh, widths 7–9 are already spent. Buy any subset of first-use coupons for widths 4,5,6 before querying. Buying is a *counterfactual pricing experiment*: it does not subtract native query credits. The physical optimal scores before purchase prices are:

| Purchased coupons | ∅ | 4 | 5 | 4,5 | 6 | 4,6 | 5,6 | 4,5,6 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Weighted score | 40 | 42 | 44 | 44 | 45 | 46 | 46 | 46 |
| Net at prices ½,1,2 | 40 | 41½ | 43 | 42½ | 43 | **43½** | 43 | 42½ |
| Net at prices ½,1,3 | 40 | 41½ | **43** | 42½ | 42 | 42½ | 42 | 41½ |

The unique choice switches from {4,6} to {5}. Width 4 didn't become more expensive; 6 did. Although every coupon has diminishing marginal returns, this violates gross substitutes, a stronger property. The corresponding M-natural exchange comparison uses the starting sum V({5})+V({4,6})=90: moving 5 alone or exchanging it for 4 or 6 gives only 86,88,89. Higher balances add the same constant 10(b−6) to every column for all b≥4, so the preference reversal persists. At the true inventory {4,6}, this is one of the five +1 native repairs: the old tree earned 45 at that point, the legal replacement earns 46. Do not add a second gain for the alternative prices.

For a separate communications example, suppose 26,32,48 mass units are behind labels A,B,C. If their labels will be revealed after the first question, a noiseless early bit should ask “C?”; one candidate policy then scores 507 if its bits are correct and 452 if they all flip. At p=¼ simply reusing this policy gives 493¼. Reoptimizing the decoder gives 493½. If errors instead announce erasure half the time, use the best known-label-bit policy when it arrives and the optimal common head when it doesn't: (507+487)/2=497. The channels separate opposite binary inputs by the same total variation of 1/2, but conceal vs disclose uncertainty.
