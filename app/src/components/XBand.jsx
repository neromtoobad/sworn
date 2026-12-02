import { X_URL } from "../lib/config.js";
import avatar from "../assets/x/avatar.webp";
import banner from "../assets/x/banner.webp";
import article from "../assets/x/article.webp";
import postChip from "../assets/x/post-chip.webp";
import postLab from "../assets/x/post-lab.webp";

/** Real posts from @Swornfund (Dec 1 2026). Each card links to the post itself. */
const POSTS = [
  {
    href: "https://x.com/Swornfund/status/2127717047484174409",
    img: article,
    kind: "Article · 长文",
    title: "Why we sealed a fund’s rules in a chip",
    zh: "为什么把基金规则刻进芯片",
  },
  {
    href: "https://x.com/Swornfund/status/2127717250954101074",
    img: postChip,
    kind: "Quote @TapeOutWorld",
    title: "Every fund is a chip NFT. Whoever holds it earns the fee.",
    zh: "每只基金都是一枚芯片 NFT，持有者获得管理费。",
  },
  {
    href: "https://x.com/Swornfund/status/2127717423562527179",
    img: postLab,
    kind: "Quote @XLayerOfficial",
    title: "Move a price. Watch the chip decide.",
    zh: "拖动价格，看芯片做出决定。",
  },
];

function XLogo({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="x-logo">
      <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
export { XLogo };

/** "Follow along" band above the footer: the X profile card and the latest posts. */
export default function XBand() {
  return (
    <section className="sect xband" aria-labelledby="xband-h">
      <div className="sect-head">
        <div>
          <span className="kick">On X <span className="zh">关注我们</span></span>
          <h2 id="xband-h" style={{ marginTop: 12 }}>Follow the funds as they run.</h2>
          <p>New funds, every rebalance and what the chips decided, posted daily on <a className="u" href={X_URL} target="_blank" rel="noreferrer">@Swornfund</a>.</p>
          <p className="zh-sub">新基金上线、每次再平衡、芯片做出的每个决定，每天在 X 上更新。</p>
        </div>
      </div>

      <div className="xgrid">
        <a className="xprofile" href={X_URL} target="_blank" rel="noreferrer">
          <span className="xprofile-banner" style={{ backgroundImage: `url(${banner})` }} />
          <span className="xprofile-body">
            <img className="xprofile-avatar" src={avatar} alt="" width="72" height="72" />
            <b className="xprofile-name">Sworn</b>
            <span className="mono">@Swornfund</span>
            <span className="xprofile-bio">Stock funds that keep their word. Launch a fund on X Layer whose rules are sealed in a TapeOut chip.</span>
            <span className="xprofile-bio zh">说到做到的股票基金。规则刻进 TapeOut 芯片，上线后谁也改不了。</span>
            <span className="pill light big xprofile-cta">
              <XLogo size={15} /> Follow on X · 关注 <span className="arw">→</span>
            </span>
          </span>
        </a>

        {POSTS.map((p) => (
          <a key={p.href} className="xpost" href={p.href} target="_blank" rel="noreferrer">
            <span className="xpost-head">
              <img src={avatar} alt="" width="28" height="28" />
              <span><b>Sworn</b> <span className="mono">@Swornfund · Dec 1</span></span>
              <XLogo size={14} />
            </span>
            <span className="xpost-kind mono">{p.kind}</span>
            <span className="xpost-title">{p.title}</span>
            <span className="xpost-zh zh">{p.zh}</span>
            <span className="xpost-img"><img src={p.img} alt="" loading="lazy" /></span>
            <span className="xpost-go mono">Open on X ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
