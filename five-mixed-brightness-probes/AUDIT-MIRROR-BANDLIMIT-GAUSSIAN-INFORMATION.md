# Independent audit — Gaussian information lower bound for mirror views

Byline: 德谬蕾. Separate AI audit of the [technical note](MIRROR-BANDLIMIT-GAUSSIAN-INFORMATION.md), not human peer review.

## 核验结论 — PASS
任一点任一单位切向的 Hessian 对角值即沿相应单位速大圆的二阶导；该限制为≤L三角多项式，Bernstein 两次给 L²∥v∥∞。对称 Hessian 的算子范数由二次型对角谱界控制，故 r=c₀L⁻² 的整范数球在固定近球 C²/正曲率先验内。去一次项的范数比较用 (I−P₁)(v−ℓ)=v，∥P₁∥为固定常数；最大 r/4 分离覆盖球，体积比给至少4ⁿ 个真模平移分离点。
对每个真实 u、每个固定探针，投影 Minkowski 和的支撑差≤r，且两平面集由统一 R+∥h_probe∥∞+r 的外接圆包含。周长≤2π该半径（用平面 Cauchy 宽度式），双向平行体包含及 Steiner 得真面积差≤C r，常数不依 u,L。无用测量线性化。
固定独立策略 seed 并给定真实过去，下一方向为固定，任一后验下两均值均在各自球基准±Cr，故各信号方差≤C²r²。独立新 Gaussian 噪声使给定真参数及历史的两通道联合熵恰为两噪声熵；上边用次可加性+方差最大熵，得到每步 ≤log(1+C²r²/σ²) nats。提前停可加常值哨兵（该条件分支信息0），视角与停止不另传信息；种子独立，链式求和给 M 倍。
均匀固定先验 Fano 分类错误≥1−(I+log2)/log N。最近真体译码，模平移误差小于半分离则必正确；L≥3、log N≥n log4，取足够小固定常数得平均失败≥1/2，因此至少一个固定体的概率≥1/2，体不依 seed 或实际噪声。分离尺度 cL⁻²，条件 M log(1+C L⁻⁴/σ²)≤c n。σ≈L⁻² 时必要 Ω(L²)，较大 σ 用 log(1+x)≤x 得 Ω(L⁶σ²)。
## 可拓展项
只限每一步真实双标量、已定独立同方差 Gaussian；无任意噪声、同尺度锐性或 σ→0 exact 门的外推。若更换噪声机制须重新核条件信息预算。
