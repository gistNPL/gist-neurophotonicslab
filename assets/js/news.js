// Central news data source.
//
// To add a new news item:
//   1. Add an entry to this array (date in YYYY-MM-DD format, unique `id`)
//      `thumbnail` is optional — cards and detail pages render fine without it.
//   2. (Optional) Add detail-only fields: subtitle, description, paperTitle,
//      closing, youtubeId, or galleryEvent: { year, id } to show Gallery photos.
//   3. Done — main page card, news index, and /news/detail.html?id=<id>
//      all render automatically, sorted by date (newest first).
window.NEWS = [
  {
    id: "2026-npl-citizenship-award-nominations",
    date: "2026-12-30",
    title: "Jaebong Jo and Hyojeong Lee nominated for the NPL Annual Citizenship Award",
    summary:
      "Jaebong Jo와 Hyojeong Lee가 2026 NPL Annual Citizenship Award 후보로 지명되었습니다.",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/thumbs/2026_citizenship_nomination_jaebong.jpeg.jpg",
    description:
      "Jaebong Jo and Hyojeong Lee were nominated for the 2026 NPL Annual Citizenship Award.",
    closing: "Many congratulations to Jaebong and Hyojeong on their nominations!",
  },

  {
    id: "2026-npl-winter-internship",
    date: "2026-12-22",
    title: "NPL Winter Internship welcomes Erin Ahn and Seoyeon Lee",
    summary:
      "Erin Ahn과 Seoyeon Lee가 GIST Neurophotonics Lab의 겨울 인턴십에 합류했습니다.",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/thumbs/2026_winter_internship_01.jpeg.jpg",
    galleryEvent: { year: 2026, id: "2026-npl-winter-internship" },
    description:
      "The GIST Neurophotonics Lab welcomed Erin Ahn and Seoyeon Lee as winter interns in December 2026.",
  },

  {
    id: "2026-summer-workshop",
    date: "2026-07-30",
    title: "NPL Summer Workshop 2026",
    summary:
      "2026 NPL 여름 워크숍이 열렸습니다. 연구실 구성원들이 한 해의 연구 성과를 발표하고 서로의 연구를 공유하는 시간을 가졌습니다.",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/2026_Summer_Workshop_presentation1.jpg",

    subtitle: "연구 발표와 교류의 시간",
    description:
      "The GIST Neurophotonics Lab held its 2026 Summer Workshop, where lab members presented their ongoing research and shared progress across the group's projects. The workshop brought together students and researchers for a full day of talks, discussion, and time spent together outside the lab.",
    youtubeId: "2ksHNfcq9S4",
    closing:
      "Thanks to everyone who presented and took part — see the Gallery for more photos from the workshop!",
  },

  {
    id: "2026-sfn-tpda-hyojeong",
    date: "2026-08-01",
    title:
      "Hyojeong Lee selected for the SfN Trainee Professional Development Award 2026",
    summary:
      "\uc774\ud6a8\uc815 \ud559\uc0dd\uc774 \ubbf8\uad6d\uc2e0\uacbd\uacfc\ud559\ud68c(Society for Neuroscience, SfN)\uc758 2026 Trainee Professional Development Award (TPDA) \uc218\uc0c1\uc790\ub85c \uc120\uc815\ub418\uc5c8\uc2b5\ub2c8\ub2e4.",

    subtitle: "Society for Neuroscience TPDA \uc218\uc0c1\uc790 \uc120\uc815",
    description:
      "Hyojeong Lee (\uc774\ud6a8\uc815) has been selected as a recipient of a 2026 Trainee Professional Development Award (TPDA) from the Society for Neuroscience (SfN), awarded on the merit and strength of her application. The award provides complimentary registration to Neuroscience 2026 (November 14-18, Washington D.C. and online), a travel stipend for recipients residing outside North America, and one year of access to Neuronline, SfN's collection of professional development and training resources for neuroscientists.",
    closing: "Congratulations to Hyojeong on this well-deserved recognition!",
  },

  {
    id: "2026-kosombe-hyojeong",
    date: "2026-05-13",
    title: "Hyojeong Lee received the Poster Award at KOSOMBE 2026",
    summary:
      "이효정 학생이 대한의용생체공학회(KOSOMBE) 2026에서 포스터상을 수상했습니다 — \"Influence of Hierarchical Task Inference on Representational Dynamics in Healthy and Aging-Like RNNs under Hidden-Rule Conditions\".",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/2026_HJL_award_KOSOMBE.png",

    // Detail-page fields (all optional)
    subtitle: "대한의용생체공학회 포스터상 수상",
    description:
      "Hyojeong Lee (이효정) was honored with the Poster Award (포스터상) at the 2026 Annual Conference of the Korean Society of Medical and Biological Engineering (대한의용생체공학회, KOSOMBE).",
    paperTitle:
      "Influence of Hierarchical Task Inference on Representational Dynamics in Healthy and Aging-Like RNNs under Hidden-Rule Conditions",
    closing: "Congratulations to Hyojeong on this well-deserved recognition!",
  },

  {
    id: "2026-kscbfm-gehan",
    date: "2026-05-30",
    title: "Gehan Fatima received the Young Investigator Award at KSCBFM 2026",
    summary:
      "Gehan Fatima가 2026 대한뇌혈류대사학회(KSCBFM)에서 Young Investigator Award를 수상했습니다.",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/2026_Gehan_award.png",

    subtitle: "대한뇌혈류대사학회 Young Investigator Award 수상",
    description:
      "Gehan Fatima was honored with the Young Investigator Award at the 2026 Conference of the Korean Society for Cerebral Blood Flow and Metabolism (대한뇌혈류대사학회, KSCBFM).",
    closing: "Congratulations to Gehan on this well-deserved recognition!",
  },

  {
    id: "2026-isa-gehan",
    date: "2026-06-20",
    title: "Gehan Fatima received an award at ISA 2026",
    summary:
      "Gehan Fatima가 2026 국제 노화 심포지엄(International Symposium on Aging, ISA)에서 수상했습니다.",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/2026_ISA_Gehan_award.png",

    subtitle: "국제 노화 심포지엄(ISA 2026) 수상",
    description:
      "Gehan Fatima was recognized with an award at the 2026 International Symposium on Aging (ISA).",
    closing: "Congratulations to Gehan on this well-deserved recognition!",
  },

  {
    id: "2026-isa-acquah",
    date: "2026-06-20",
    title: "Acquah Emmanuel received an award at ISA 2026",
    summary:
      "Acquah Emmanuel이 2026 국제 노화 심포지엄(International Symposium on Aging, ISA)에서 수상했습니다.",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/2026_ISA_Acquah_award.jpeg",

    subtitle: "국제 노화 심포지엄(ISA 2026) 수상",
    description:
      "Acquah Emmanuel was recognized with an award at the 2026 International Symposium on Aging (ISA).",
    closing: "Congratulations to Acquah on this well-deserved recognition!",
  },

  {
    id: "2026-isa-ashiq",
    date: "2026-06-20",
    title: "Akm Ashiquzzaman received an award at ISA 2026",
    summary:
      "Akm Ashiquzzaman(아시크)이 2026 국제 노화 심포지엄(International Symposium on Aging, ISA)에서 수상했습니다.",
    thumbnail:
      "/gist-neurophotonicslab/assets/img/gallery/2026/2026_ISA_Ashiq_award.png",

    subtitle: "국제 노화 심포지엄(ISA 2026) 수상",
    description:
      "Akm Ashiquzzaman was recognized with an award at the 2026 International Symposium on Aging (ISA).",
    closing: "Congratulations to Ashiq on this well-deserved recognition!",
  },
];

window.NEWS_HELPERS = {
  sortedDesc() {
    return [...window.NEWS].sort((a, b) => b.date.localeCompare(a.date));
  },
  findById(id) {
    return window.NEWS.find((n) => n.id === id) || null;
  },
  detailUrl(id) {
    return "/gist-neurophotonicslab/news/detail.html?id=" + encodeURIComponent(id);
  },
  formatDate(iso) {
    // "2026-05-13" -> "2026.05.13"
    return iso.replace(/-/g, ".");
  },
  escape(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },
};
