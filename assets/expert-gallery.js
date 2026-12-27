import {EXPERTS, EXPERT_CATEGORIES} from "./expert-catalog.js?v=e2da177212ce";

const categories = ["全部", ...EXPERT_CATEGORIES];
const sortChoices = ["综合", "最新", "最热"];
const explanations = [
  ["技能", "单项能力，比如引用核验、产业链分析"],
  ["模板", "报告的大纲和默认技能"],
  ["专家", "在模板之上，还负责问清需求、统一写作规范和交付前自查"]
];

export function sortByActivity(items, sort = "综合") {
  const result = items.slice();
  if (sort === "最新") result.sort((a, b) => b.updated.localeCompare(a.updated));
  if (sort === "最热") result.sort((a, b) => b.usage - a.usage);
  return result;
}

function matchingExperts(term) {
  if (!term) return EXPERTS;
  const query = term.toLocaleLowerCase();
  return EXPERTS.filter(item =>
    [item.name, item.intro, item.pos, item.kw, item.category, item.group, item.cat, ...item.scenes.flat(), ...item.skills]
      .some(text => text.toLocaleLowerCase().includes(query)));
}

export function createExpertGallery(React, h, SkillCategoryStrip) {
  function SortSegments({value, onChange, label}) {
    return h.jsx("div", {className:"activity-sort", role:"group", "aria-label":label,
      children:sortChoices.map(choice => h.jsx("button", {
        type:"button", "aria-pressed":choice === value, onClick:() => onChange(choice), children:choice
      }, choice))
    });
  }

  function ExpertAvatar({expert, size = 34}) {
    return h.jsx("span", {className:"expert-avatar", "aria-hidden":true, "data-portrait":expert.id,
      style:{width:size, height:size}});
  }

  function ExpertHelp() {
    const [dismissed, setDismissed] = React.useState(false);
    return h.jsxs("div", {className:"expert-help", onMouseEnter:() => setDismissed(false), children:[
      h.jsx("button", {type:"button", "aria-label":"技能、模板和专家的区别", "aria-describedby":"expert-explanation",
        onFocus:() => setDismissed(false), onKeyDown:event => { if (event.key === "Escape") setDismissed(true); },
        children:h.jsxs("svg", {width:16,height:16,viewBox:"0 0 16 16","aria-hidden":true,fill:"none",stroke:"currentColor",strokeWidth:1.3,
          children:[h.jsx("circle",{cx:8,cy:8,r:6.2}),h.jsx("path",{d:"M8 7.2v3.6M8 5.1v.15",strokeLinecap:"round"})]})
      }),
      h.jsx("dl", {id:"expert-explanation", role:"tooltip", hidden:dismissed,
        children:explanations.map(([name, text]) => h.jsxs(h.Fragment, {children:[
          h.jsx("dt", {children:name}), h.jsx("dd", {children:text})
        ]}, name))
      })
    ]});
  }

  function ExpertCard({expert, onDetails, onSummon}) {
    const [quiet, setQuiet] = React.useState(false);
    const title = React.useRef(null);
    function openDetails() {
      title.current.focus({preventScroll:true});
      onDetails(expert.id);
    }
    return h.jsxs("article", {
      className:"expert-card", "data-expert":expert.id, "data-quiet":quiet, "aria-label":expert.name,
      onMouseLeave:() => setQuiet(false),
      onClick:event => {
        if (!event.target.closest("button") && !window.getSelection()?.toString()) openDetails();
      },
      children:[
        h.jsxs("div", {className:"expert-card-top", children:[
          h.jsx(ExpertAvatar, {expert, size: 36}),
          h.jsx("button", {type:"button", ref:title, className:"expert-card-name", onClick:openDetails,
            "aria-haspopup":"dialog", "aria-label":expert.name+"详情", children:expert.name}),
          h.jsxs("span", {className:"skill-card-category expert-card-count", children:[
            h.jsx("svg", {className:"expert-count-icon", width:13, height:13, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.7, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true,
              children:h.jsx("path", {d:"M10 3.5a2 2 0 1 1 4 0v1h3.5A1.5 1.5 0 0 1 19 6v3.5h-1a2 2 0 1 0 0 4h1V17a1.5 1.5 0 0 1-1.5 1.5H14v-1a2 2 0 1 0-4 0v1H6.5A1.5 1.5 0 0 1 5 17v-3.5h1a2 2 0 1 0 0-4H5V6a1.5 1.5 0 0 1 1.5-1.5H10Z"})}),
            expert.skills.length+" 个技能"
          ]})
        ]}),
        h.jsx("p", {className:"expert-card-intro", title:expert.intro, children:expert.pos}),
        h.jsxs("div", {className:"expert-card-meta", children:[
          h.jsx("span", {className:"expert-card-usage", children:expert.usage.toLocaleString("zh-CN")+" 次使用"}),
          h.jsxs("button", {type:"button", className:"expert-summon", "aria-label":"召唤专家："+expert.name,
            onClick:event => {
              setQuiet(event.detail > 0);
              onSummon(expert.id);
            }, children:[
              h.jsxs("svg", {width:14, height:14, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.8, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true, children:[
                h.jsx("path", {d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),
                h.jsx("circle", {cx:9, cy:7, r:4}),
                h.jsx("path", {d:"M19 8v6M16 11h6"})
              ]}),
              "召唤专家"
            ]})
        ]})
      ]
    });
  }

  function ExpertGallery({onDetails, onSummon, onTopic}) {
    const [category, setCategory] = React.useState("全部");
    const [sort, setSort] = React.useState("综合");
    const [query, setQuery] = React.useState("");
    const strip = React.useRef(null);
    const search = React.useRef(null);
    const term = query.trim();
    const matches = matchingExperts(term);
    // A topic without a direct expert match is still useful as a research subject.
    const topic = matches.length ? "" : term;
    const filtered = (topic ? EXPERTS : matches).filter(item => category === "全部" || item.category === category);
    const visible = sortByActivity(filtered, sort);
    React.useEffect(() => { onTopic(topic); }, [topic, onTopic]);

    function clearSearch() {
      setQuery("");
      search.current.focus({preventScroll:true});
    }

    return h.jsxs(h.Fragment, {children:[
      h.jsxs("header", {className:"resource-header expert-header", children:[
        h.jsxs("div", {className:"skill-gallery-toolbar", children:[
          h.jsxs("div", {className:"skill-gallery-heading", children:[
            h.jsx("h2", {className:"expert-heading", children:"召唤专家"}),
            h.jsx(ExpertHelp, {})
          ]}),
          h.jsxs("div", {className:"skill-gallery-filters library-filter-controls",role:"group","aria-label":"专家筛选",children:[
            h.jsxs("label", {className:"skill-gallery-search", children:[
              h.jsxs("svg", {width:16,height:16,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:1.7,
                strokeLinecap:"round","aria-hidden":true,children:[
                  h.jsx("circle",{cx:8.5,cy:8.5,r:6}), h.jsx("path",{d:"m13 13 4.5 4.5"})
                ]}),
              h.jsx("input", {ref:search,type:"search",className:"lib-field","aria-label":"搜索专家、领域或场景",
                placeholder:"搜索专家、领域或场景",value:query,onChange:event => setQuery(event.target.value)})
            ]}),
            h.jsx(SortSegments, {label:"专家排序",value:sort,onChange:setSort})
          ]})
        ]}),
        h.jsx(SkillCategoryStrip, {strip,label:"专家分类",children:categories.map(choice =>
          h.jsx("button", {type:"button","aria-pressed":choice === category,onClick:() => setCategory(choice),children:choice},choice))})
      ]}),
      topic && visible.length > 0 && h.jsxs("div", {className:"expert-topic", role:"status", children:[
        h.jsx("span", {children:"没有专家直接匹配「"+topic+"」。专家按研究方法划分，下面每位召唤后都能研究这个主题。"}),
        h.jsx("button", {type:"button", onClick:clearSearch, children:"清空搜索"})
      ]}),
      visible.length
        ? h.jsx("section", {className:"expert-grid", "aria-label":"专家列表",
            children:visible.map(expert => h.jsx(ExpertCard, {expert,onDetails,onSummon}, expert.id))})
        : h.jsxs("wb-empty", {pose:term?"seek":"sift",
            heading:term?"当前分类没有匹配的专家":"该分类下暂无专家",
            note:term&&matches.length?"全部分类中有 "+matches.length+" 位匹配的专家。":"",
            children:[
              h.jsx("button", {type:"button", "data-primary":"", onClick:() => {
                setCategory("全部");strip.current.scrollLeft = 0;search.current.focus({preventScroll:true});
              }, children:term?"查看全部分类":"清除筛选"}),
              term&&h.jsx("button",{type:"button","data-link":"",onClick:clearSearch,children:"清除搜索"})
            ]})
    ]});
  }

  return {ExpertGallery, SortSegments, ExpertAvatar};
}
