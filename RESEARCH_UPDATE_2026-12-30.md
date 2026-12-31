# 世界模型地图更新记录 · 2026-12-30

本轮更新原始 7 组关注对象及 MirroS / AgentGarten。其他公司保留原有资料与各条目核验日期，不代表全部重新检索。未执行 Git 提交或推送。

## 技术与产品

- AgentGarten：以 [GitHub README](https://github.com/MirroS-Lab/AgentGarten) 为准，11-29 发布双向教师与预蒸馏因果 checkpoint。实时服务、交互前端、code worlds 与 agent practice loop 仍有 TODO；不描述为完整托管服务已交付。
- [EmbodiVerse](https://mirros.ai/blog/embodiverse)：MirroS 近期发布，官方宣称覆盖 143 种 embodiment、1,000 项任务；不作为独立复现结果。
- [SeedWorld](https://seed.bytedance.com/zh/seedworld)：已公开 1.0 Preview，替代此前仅有内部预计交付的描述；研发个人职责未公开。
- [LingBot-World v2](https://github.com/robbyant/lingbot-world-v2)：补 09-10 新检查点和推理配置边界；官方演示指标与独立实测分开。
- [Echo GitHub 组织](https://github.com/Echo-Team-Joy-Future-Academy-JD)：补 Echo-Infinity；未公开组织成员，不能反推员工名单。
- HappyOyster 1.5 / Adventure：本轮仅获得二手报道线索，功能/指标继续待核；空间记忆列相邻能力。

## 本轮新增：路线与国际/中国项目

这次更新是在原网页的数据结构上加节点，没有把另一份 HTML 合并进来。公司/项目介绍链接到官方产品页、官方论文或代码；项目个人 roster 未公开的条目维持“未公开”，不从作者姓名推断雇佣、岗位、国籍或具体分工。

- [Google DeepMind Genie 3](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/)：交互式可探索环境研究预览；官方指标和限制按原文表述，不视为通用开放 API。
- [NVIDIA Cosmos](https://www.nvidia.com/en-us/ai/cosmos/)：面向 Physical AI 的多组件世界基础模型与数据/训练平台；分开看模型、工具、许可和硬件工作流。
- [Meta V-JEPA 2](https://arxiv.org/abs/2506.09985)：潜空间视频预测与物理理解路线；和逐帧渲染的可玩世界模型分开比较。
- [腾讯 HY-World 2.0](https://github.com/Tencent-Hunyuan/HY-World-2.0)：空间重建/生成路线，涉及可导航 3DGS 与 mesh 世界表示；许可证按组件核验。
- [Seedleap Zing-0.5](https://arxiv.org/abs/2609.17909)：因果自回归、动作/文本交互的开源研究节点；性能需绑定论文实验配置。
- [爱诗科技 PixVerse R1](https://aishiai.com/about)：公司与公开报道中的实时交互世界模型产品方向；性能宣传不作为独立复测，个人研发名单未公开。
- [Wayve GAIA-2](https://wayve.ai/thinking/gaia-2/)：面向自动驾驶训练、验证与长尾场景研究的世界模拟路线；生成场景不等同安全认证或真实道路验证。

应用流派从 4 类扩展为 7 类：新增“潜空间预测与物理世界理解”“自动驾驶与场景仿真”“代码世界与智能体训练”。评估上补充区分：生成像素 vs. 预测潜表征、空间资产 vs. 可玩环境、场景模拟 vs. 真实闭环、世界生成器 vs. 智能体本身。新增项目的可核验公开人才信息目前不足以安全扩展 roster，后续若有论文作者主页、官方技术分享或明确人员页面，再逐项补充。

## 人才

[AgentGarten arXiv v2](https://arxiv.org/abs/2610.12374) 共 15 位作者，补入此前漏列的 Chengyang Li。论文关联、当前任职、个人具体贡献分别判断。

已核验个人主页：

- [池家伟](https://chijw.github.io/)：清华电子系硕士、MirroS 实习；主页回链 GitHub。
- [刘芳甫](https://liuff19.github.io/)：MirroS Founder & CEO、清华电子系博士生；主页回链 X / GitHub。
- [吴嘉龙](https://manchery.github.io/)：MirroS 联创 / CRO、AgentGarten Co-Project Lead；清华软件学院博士，曾 Seed 实习。
- [Hanyang Wang](https://hanyang-21.github.io/)：清华电子系硕士、计算机本科。
- [戴启宇](https://daiqy.github.io/)：北大博士、硕士，武汉大学本科。
- [Jun Gao](https://j-lab.ai/)：NVIDIA Research Scientist、Toronto 博士；主页表示将加入 Michigan EECS，未写成已入职。
- [吕江燃](https://jiangranlv.github.io/)：MirroS 联创、北大计算机博士；NVIDIA Cosmos Lab collaborating scientist 不等于正式雇员。
- [龙明盛](https://ise.thss.tsinghua.edu.cn/~mlong/)：清华软件学院长聘副教授、THUML 负责人，修正此前院系与职级。
- [段岳琪](https://duanyueqi.github.io/)：主页自述清华电子系教轨助理教授；主页更新时间较早，后续职级仍需校方公告复核。

未核到唯一履历的作者保留论文关联，不由姓名推断国籍、雇佣、学位或个人贡献。

## 社媒范围与限制

网页新增逐团队核验表，含可点击入口与证据边界。检索结合官网/作者回链、项目仓库、论文与公开搜索索引，涉及 X、LinkedIn、微信、小红书、微博、B 站、Instagram、GitHub 和 Hugging Face。不同团队获得的可读结果不同，不表示每个平台的所有历史内容均已获取。

- MirroS：官网回链 X、LinkedIn、小红书，读取 MirroS Tech 微信技术文章；小红书可见项目/招聘内容。部分 X / LinkedIn 内容受登录、动态加载限制。
- 生数 Causal Forcing：[赵敏主页](https://gracezhao1997.github.io/)确认个人小红书入口、GitHub、知乎、B 站旧讲座。小红书动态未读取；EGSDE 旧讲座不当作世界模型新发布。
- Tripo：项目页与 LinkedIn 发布入口；GitHub 组织成员不自动视为 Eden 作者。
- HappyOyster：X / Instagram 候选账号尚未取得官网回链，继续待核。
- 京东 / LingBot / Kling / Seed：主要以项目仓库、官方产品页和个人主页为技术证据；团队专属账号与公司营销账号分开，不由转发推断内部人员。

“未找到”表示本轮未获得足以归属的证据，不表示账号或内容不存在。不采集私人手机号、邮箱、二维码或非公开资料。

## 本地交付

源文件：`work/world-model-talent-map-expanded.html`；独立网页：`outputs/world-model-talent-map.html`。运行 README 中两个 Node 命令后，再在 GitHub Desktop 查看变更并手动提交、推送。笔记及颜色仍保存在各访问者浏览器，不随网页更新同步给其他人。
