import { aboutMe } from "./aboutme";

export interface Publication {
  id?: string;
  year: string;
  conference: string;
  title: string;
  authors?: string;
  paperUrl?: string;
  arxivId?: string;
  codeUrl?: string;
  projectUrl?: string;
  bibtex?: string;
  tldr?: string;
  selected?: boolean;
  figure?: { src: string; width: number; height: number; alt: string; source: string };
  detailLabel?: string;
  detailImageUrl?: string;
  abstract?: string;
  award?: string;
  rank?: string;
  institutions?: string[]; // Collaborating institutions
  status?: string; // e.g., "under review", "accepted", etc.
}

export function isFirstAuthor({ authors }: Publication): boolean {
  return authors?.split(",", 1)[0].trim() === aboutMe.name;
}

const ge2eadPreprint = "https://doi.org/10.36227/techrxiv.176523315.56439138/v2";

export const publicationData: Publication[] = [
  // Selected papers appear first, in the order below.
  {
    id: "iac",
    year: "2027",
    conference: "ICLR",
    title:
      "Do Driving World-Action Models Imagine What They Plan? Image–Action Consistency for Evaluation and Learning",
    authors:
      "Zhiwen Chen, Peinan Li, Pinyu Zhu, Zhaosinuo Zhang, Weining Zhang, Bingzhao Gao, Lei He, Jun Ma",
    paperUrl: "https://openreview.net/forum?id=W52Hh99Iy6",
    status: "Accepted",
    selected: true,
    figure: {
      src: "/research/iac.webp",
      width: 1648,
      height: 824,
      alt: "IAC compares motion in the generated video with the planned trajectory in a shared coordinate system.",
      source: "https://openreview.net/pdf?id=W52Hh99Iy6#page=4",
    },
    tldr: "IAC measures how closely the motion in a model’s imagined video matches its planned trajectory.",
  },
  {
    id: "cartender",
    year: "2027",
    conference: "ICLR",
    title: "Cartender: Verifiable Language-Conditioned Driving by Learning the Drives Not Taken",
    authors: "Zhiwen Chen, Benjin Zhu, Xie Yan, Jun Ma",
    paperUrl: "https://openreview.net/forum?id=f98IzBjdsa",
    arxivId: "2610.26390",
    status: "Accepted",
    selected: true,
    figure: {
      src: "/research/cartender.webp",
      width: 1400,
      height: 674,
      alt: "Cartender tests how a change in instructions affects driving behavior in the same scene.",
      source: "https://arxiv.org/pdf/2610.26390v2#page=2",
    },
    tldr: "Cartender uses alternative paths in a scene to teach cars to follow driving instructions.",
  },
  {
    year: "2027",
    conference: "ICLR",
    title: "SparseWAM: Driving World-Action Models are Worth 16 Register Tokens",
    authors:
      "Yixiang Yang, Lizhong Zhang, Xingyu Zhang, Zhiwen Chen, Jie Ling, Qiankun Yu, Xingliang Liu, Yang Lei, Zhipeng Zhang",
    paperUrl: "https://openreview.net/forum?id=6ISCyimm6T",
    arxivId: "2611.00044",
    status: "Accepted",
    selected: true,
    figure: {
      src: "/research/sparsewam.webp",
      width: 2169,
      height: 1134,
      alt: "SparseWAM pretrains sparse queries and then jointly denoises trajectories and future representations.",
      source: "https://arxiv.org/html/2611.00044v1#S4.F2",
    },
    tldr: "SparseWAM represents future driving scenes with 16 register tokens.",
  },
  {
    year: "2027",
    conference: "ICLR",
    title:
      "Language2Drive: Do Vision-Language-Action Models Really Follow the Instructions in Autonomous Driving?",
    authors:
      "Zihan You, Zehua Fan, Wenqi Lyu, Aoqi Wang, Ni Wang, Yifei Yang, Linge Zhao, Huan Li, Sining Ang, Yuguang Yang, Jueyu Chen, Xiangyu Li, Jieyuan Pei, Yuxin Wang, Zhiwen Chen, Jiaqi Li, Wenxuan Song, Yanyuan Qiao, Benjin Zhu, Haoang Li, Yan Wang",
    paperUrl: "https://openreview.net/forum?id=lrLgeMycax",
    arxivId: "2610.16634",
    status: "Accepted",
    selected: true,
    figure: {
      src: "/research/language2drive.webp",
      width: 1456,
      height: 784,
      alt: "Language2Drive pairs different instructions with the same driving scene to test whether a vehicle follows them.",
      source: "https://arxiv.org/pdf/2610.16634v2#page=4",
    },
    tldr: "Language2Drive tests whether a vehicle’s actions match the passenger’s instructions.",
  },
  {
    id: "ge2ead",
    year: "2026",
    conference: "IJCV",
    status: "Accepted",
    title: "Survey of General End-to-End Autonomous Driving: A Unified Perspective",
    authors:
      "Yixiang Yang, Chuanrong Han, Runhao Mao, Hanshi Wang, Zhiwen Chen, Yantai Yang, Qianli Ma, Xuesong Chen, Shaoshuai Shi, Zhipeng Zhang",
    paperUrl: ge2eadPreprint,
    projectUrl: "https://autolab-sai-sjtu.github.io/GE2EAD/",
    selected: true,
    figure: {
      src: "/research/ge2ead.webp",
      width: 2114,
      height: 960,
      alt: "Five approaches to end-to-end driving, from direct planning to using vision-language models during training or at inference.",
      source: ge2eadPreprint,
    },
    tldr: "We compare vision-based, vision-language, and hybrid driving systems across more than 200 papers.",
    institutions: ["SJTU", "DiDi Chuxing"],
  },
  {
    id: "cityweave",
    year: "2026",
    conference: "KDD",
    selected: true,
    figure: {
      src: "/research/cityweave.webp",
      width: 1482,
      height: 581,
      alt: "CityWeave trains a travel planner with supervised fine-tuning and rewards for satisfying user preferences and real-world constraints.",
      source: "https://doi.org/10.1145/3770855.3818979",
    },
    title:
      "CityWeave: Weaving User Needs and World Constraints for Personalized and Reliable Mobility Planning",
    authors: "Ao Wang, Zhiwen Chen, Shen Wang, Qiang Xia, Yi Zhou, Jian Li",
    paperUrl: "https://doi.org/10.1145/3770855.3818979",
    tldr: "CityWeave combines traveler preferences, maps, and transit schedules to plan door-to-door trips.",
    rank: "CCF A",
    status: "Oral",
    detailImageUrl: "/kdd.png",
    abstract:
      "Urban door-to-door (D2D) mobility planning is a core task for AI-powered smart cities, requiring models to capture individual mobility behavior and generate optimized plans under real-world urban constraints such as network connectivity and service schedules. Existing methods face fundamental limitations. Optimization-based approaches rely on static costs and fail to capture individual-specific preferences. LLM-agent-based approaches often have weak spatio-temporal reasoning and unstable constraint tracking, which reduces feasibility and reliability. In this study, we propose CityWeave, a VLM-based framework for urban D2D mobility planning that integrates the Who--When--Where--How (3W1H) reasoning paradigm with a two-stage training scheme. CityWeave learns this paradigm through supervised fine-tuning and is further improved by reinforcement learning based enhancement. A dataset of 180,000 real-world samples from 80,000 users is constructed to support training and evaluation. The model learns to identify user needs (Who), reason over departure and arrival time windows (When), read maps and spatial topology (Where), and invoke routing tools (How) to generate feasible plans. We further introduce a unified User--World Grounding (UWG) module that enforces navigation-based world constraints and evaluates personalization with respect to the user profile. Extensive experiments show that CityWeave achieves a state-of-the-art Final Pass Rate of 64.7% and a Commonsense Pass Rate of 92.4%, outperforming both conventional non-LLM planning pipelines and strong LLM-agent baselines. These results demonstrate that structured reasoning over human mobility behavior, combined with explicit user and world grounding, offers a practical path toward reliable and personalized planning agents for smart urban transportation systems.",
    institutions: [
      "Tongji University",
      "The Hong Kong University of Science and Technology (Guangzhou)",
      "The Hong Kong Polytechnic University",
    ],
  },
  {
    year: "2025",
    conference: "NeurIPS",
    selected: true,
    figure: {
      src: "/research/hcrmp.webp",
      width: 1788,
      height: 1113,
      alt: "HCRMP combines semantic hints from a language model with an actor and multiple critics for motion planning.",
      source:
        "https://proceedings.neurips.cc/paper_files/paper/2025/file/9851fb4a60b303319c66d86c36c3a0ef-Paper-Conference.pdf#page=4",
    },
    title: "HCRMP: A LLM-Hinted Contextual Reinforcement Learning Framework for Autonomous Driving",
    authors: "Zhiwen Chen, H. Deng, Z. Li, H. Wen, G. Jin, R. Yu, B. Leng",
    paperUrl: "https://arxiv.org/abs/2505.15793",
    tldr: "HCRMP uses hints from a language model to help a reinforcement learning agent plan how to drive.",
    rank: "CCF A",
    status: "Accepted",
    detailImageUrl: "/hcrmp.png",
    detailLabel: "poster",
    abstract:
      "Integrating the understanding and reasoning capabilities of Large Language Models (LLM) with the self-learning capabilities of Reinforcement Learning (RL) enables more reliable driving performance under complex driving conditions. There has been a lot of work exploring LLM-Dominated RL methods in the field of autonomous driving motion planning. These methods, which utilize LLM to directly generate policies or provide decisive instructions during policy learning of RL agent, are centrally characterized by an over-reliance on LLM outputs. However, LLM outputs are susceptible to hallucinations. Evaluations show that state-of-the-art LLM indicates a non-hallucination rate of only approximately 57.95% when assessed on essential driving-related tasks. Thus, in these methods, hallucinations from the LLM can directly jeopardize the performance of driving policies. This paper argues that maintaining relative independence between the LLM and the RL is vital for solving the hallucinations problem. Consequently, this paper is devoted to propose a novel LLM-Hinted RL paradigm. The LLM is used to generate semantic hints for state augmentation and policy optimization to assist RL agent in motion planning, while the RL agent counteracts potential erroneous semantic indications through policy learning to achieve excellent driving performance. Based on this paradigm, we propose the HCRMP (LLM-Hinted Contextual Reinforcement Learning Motion Planner) architecture, which is designed that includes ①Augmented Semantic Representation Module to extend state space. ②Contextual Stability Anchor Module enhances the reliability of multi-critic weight hints by utilizing information from the knowledge base. ③Semantic Cache Module is employed to seamlessly integrate LLM low-frequency guidance with RL high-frequency control. Extensive experiments in CARLA validate HCRMP's strong overall driving performance. HCRMP achieves a task success rate of up to 80.3% under diverse driving conditions with different traffic densities. Under safety-critical driving conditions, HCRMP significantly reduces the collision rate by 11.4%, which effectively improves the driving performance in complex scenarios.",
    institutions: ["Tongji University", "SenseTime Research"],
  },
  {
    year: "2022",
    conference: "Journal of Tongji University (Natural Science Edition)",
    title:
      "A Global Path Planning Method for Multi-Vehicle Autonomous Parking Based on Multi-Attribute Decision Making",
    authors: "Zhiwen Chen, Z. Li, J. Wu, et al.",
    status: "Accepted",
    institutions: ["Tongji University"],
  },
  {
    year: "",
    conference: "",
    title:
      "RegAD: Rethinking Regressive versus Generative Planning in End-to-End Autonomous Driving",
    status: "Manuscript",
  },
  {
    year: "2026",
    conference: "IEEE TPAMI",
    title: "Typed Budgets for Object-Relational Driving World Models",
    status: "Under Review",
  },
  {
    year: "",
    conference: "IEEE Transactions on Neural Networks and Learning Systems",
    title:
      "A Survey of Reinforcement Learning-Based Motion Planning for Autonomous Driving: Lessons Learned from a Driving Task Perspective",
    authors:
      "Z. Li, G. Jin, R. Yu, Zhiwen Chen, N. Li, W. Han, L. Xiong, B. Leng, J. Hu, I. Kolmanovsky, D. Filev",
    paperUrl: "https://arxiv.org/abs/2503.23650",
    status: "Under Review",
    institutions: ["Tongji University", "University of Michigan", "Texas A&M University"],
  },
];
