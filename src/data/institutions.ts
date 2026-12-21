function institution(label: string, logo: string, name = label) {
  return { label, logo: "/logos/" + logo, name };
}

export const institutions = {
  adelaide: institution("University of Adelaide", "adelaide.ico"),
  amazon: institution("Amazon", "amazon.png"),
  bistu: institution("BISTU", "bistu.png", "Beijing Information Science and Technology University"),
  bjtu: institution("Beijing Jiaotong University", "bjtu.png"),
  cas: institution("Chinese Academy of Sciences", "cas.png"),
  didi: institution("DiDi Chuxing", "didi-mark.png", "Voyager Research, DiDi Chuxing"),
  epfl: institution("EPFL", "epfl.png", "École polytechnique fédérale de Lausanne"),
  hithink: institution("HiThink Research", "hithink.png"),
  hku: institution("HKU", "hku.png", "The University of Hong Kong"),
  hkust: institution(
    "HKUST",
    "hkust-mark.png",
    "The Hong Kong University of Science and Technology",
  ),
  hkustGz: institution(
    "HKUST (GZ)",
    "hkust-gz.png",
    "The Hong Kong University of Science and Technology (Guangzhou)",
  ),
  hust: institution("HUST", "hust.png", "Huazhong University of Science and Technology"),
  liAuto: institution("Li Auto", "li-auto.ico", "Li Auto Inc."),
  michigan: institution("University of Michigan", "University of Michigan.webp"),
  nio: institution("NIO", "nio.png"),
  polyu: institution("PolyU", "polyu.png", "The Hong Kong Polytechnic University"),
  sensetime: institution("SenseTime Research", "sensetime.png"),
  seu: institution("Southeast University", "seu.png"),
  sjtu: institution("SJTU", "sjtu.png", "Shanghai Jiao Tong University"),
  tamu: institution("Texas A&M University", "Texas A&M University.webp"),
  tongji: institution("Tongji University", "tongji.png"),
  tsinghua: institution("Tsinghua University", "tsinghua.png"),
  tsinghuaAir: institution(
    "Tsinghua AIR",
    "tsinghua.png",
    "Institute for AI Industry Research (AIR), Tsinghua University",
  ),
  uiuc: institution("UIUC", "uiuc.png", "University of Illinois Urbana-Champaign"),
  ustc: institution("USTC", "ustc.png", "University of Science and Technology of China"),
  utAustin: institution("UT Austin", "ut-austin.png", "The University of Texas at Austin"),
  whu: institution("Wuhan University", "whu.png"),
  zaofu: institution(
    "Guangzhou Zaofu",
    "halo.png",
    "Guangzhou Zaofu Intelligent Technology Co., Ltd.",
  ),
};

export type InstitutionId = keyof typeof institutions;
