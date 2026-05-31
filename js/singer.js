(function () {
  "use strict";

  var toneById = {
    yyqx: 0,
    mayday: 1,
    sodagreen: 2,
    zhanghuimei: 3,
    caiyilin: 4,
    dengziqi: 5,
    zhoushen: 0,
    linjunjie: 1,
    gaorenxing: 2,
    taylor: 3,
    lanadelrey: 4,
    billieilish: 5,
  };

  var singers = [
    {
      id: "yyqx",
      name: "易烊千玺",
      category: "male",
      tag: "演员之外，他的音乐像一间深夜唱片店。",
      heat: 1,
      trackCount: 8,
      songs: ["粉雾海", "温差感", "四字歌", "Fall"],
      avatar: "image/yyqxtouxiang.jpg",
      achieveParas: [
        "首张个人专辑《刘艳芬》获2023年豆瓣年度高分专辑（9.1分），实体销量破20万张。",
        "单曲《粉雾海》上线24小时QQ音乐评论破100万，蝉联由你音乐榜三周冠军。",
        "2020-2024年连续四届获得TMEA腾讯音乐娱乐盛典“年度最具影响力歌手”。",
      ],
    },
    {
      id: "mayday",
      name: "五月天",
      category: "band",
      tag: "青春、热血、梦想的代名词，歌词直击人心，演唱会气氛燃爆。",
      heat: 2,
      trackCount: 14,
      songs: ["倔强", "突然好想你", "恋爱ing", "干杯"],
      avatar: "image/wuyuetian.jpg",
      achieveParas: [
        "四度获得金曲奖“最佳乐团”（第16、20、23、28届），华语乐团纪录保持者。",
        "“人生无限公司”巡演122场，动员超420万人次，票房约2.5亿美元。",
        "专辑《第二人生》《自传》均获金曲奖最佳国语专辑。",
      ],
    },
    {
      id: "sodagreen",
      name: "苏打绿",
      category: "band",
      tag: "古典与摇滚交织，主唱吴青峰嗓音独特，歌词诗性强，从情感到社会关怀。",
      heat: 3,
      trackCount: 13,
      songs: ["小情歌", "你在烦恼什么", "无与伦比的美丽", "冬·未了"],
      avatar: "image/sudalv.jpg",
      achieveParas: [
        "第27届金曲奖“最佳国语专辑”（《冬·未了》），并横扫最佳乐团、最佳制作人等5项大奖。",
        "韦瓦第计划（四季四张专辑）被誉为华语乐坛最具艺术概念的系列作品。",
        "2023年复刻专辑《陪我歌唱》登顶五大唱片年榜，并在小巨蛋连唱3天门票秒杀。",
      ],
    },
    {
      id: "zhanghuimei",
      name: "张惠妹",
      category: "female",
      tag: "音域宽广、情感浓烈，从抒情到摇滚都能驾驭，现场感染力极强。",
      heat: 4,
      trackCount: 15,
      songs: ["听海", "记得", "三天三夜", "彩虹"],
      avatar: "image/zhanghuimei.jpg",
      achieveParas: [
        "三届金曲奖“最佳国语女歌手”（第13、21、26届），入围次数14次为女歌手之最。",
        "专辑《Bad Boy》台湾销量138万，打破当时华语女歌手销量纪录。",
        "“ASMR”世界巡演首位在台北小巨蛋连开12场的女歌手。",
      ],
    },
    {
      id: "caiyilin",
      name: "蔡依林",
      category: "female",
      tag: "唱跳全能，曲风多变，从流行舞曲到实验电子，舞台与概念表达一直引领潮流。",
      heat: 5,
      trackCount: 14,
      songs: ["舞娘", "Play 我呸", "怪美的", "倒带"],
      avatar: "image/caiyilin.jpg",
      achieveParas: [
        "第18、24、30届金曲奖“最佳国语女歌手”+“年度歌曲”。",
        "专辑《Ugly Beauty》销量破15万张，获得金曲奖年度专辑奖。",
        "“Ugly Beauty”巡演全球37场，票房超1.5亿美元，华语女歌手纪录。",
      ],
    },
    {
      id: "dengziqi",
      name: "邓紫棋",
      category: "female",
      tag: "创作和唱功绑在一起，越听越狠。",
      heat: 6,
      trackCount: 10,
      songs: ["光年之外", "句号", "天空没有极限"],
      avatar: "image/dengziqi.jpg",
      achieveParas: [
        "2014年《我是歌手》总决赛亚军，凭借《泡沫》《光年之外》打开内地市场。",
        "YouTube华语歌手最快破亿记录保持者（《光年之外》MV播放量2.7亿）。",
        "30届金曲奖评审团奖（专辑《摩天动物园》），并入围最佳国语女歌手。",
      ],
    },
    {
      id: "zhoushen",
      name: "周深",
      category: "male",
      tag: "声音很薄，却能盖住整首歌的情绪。",
      heat: 7,
      trackCount: 12,
      songs: ["大鱼", "光亮", "花开忘忧"],
      avatar: "image/zhoushen.jpeg",
      achieveParas: [
        "2023年央视春晚独唱《花开忘忧》，歌曲全网播放量超50亿。",
        "荣获第30届东方风云榜“最佳男歌手”、第28届全球华语榜中榜“内地最受欢迎男歌手”。",
        "献唱30+部影视剧OST（《大鱼》《如愿》《光亮》等），被称为“OST之王”。",
      ],
    },
    {
      id: "linjunjie",
      name: "林俊杰",
      category: "male",
      tag: "情歌里也能听见很新的编曲。",
      heat: 8,
      trackCount: 11,
      songs: ["交换余生", "不为谁而作的歌", "愿与愁"],
      avatar: "image/linjunjie.jpg",
      achieveParas: [
        "两届金曲奖“最佳国语男歌手”（第25届、第27届）。",
        "专辑《伟大的渺小》销量亚洲破150万，数字专辑《交换余生》QQ音乐销量破800万张。",
        "“圣所”世界巡回演唱会总票房超2亿美元，华语歌手单轮巡演纪录之一。",
      ],
    },
    {
      id: "gaorenxing",
      name: "告五人",
      category: "band",
      tag: "夜里开小声当背景刚好。",
      heat: 9,
      trackCount: 7,
      songs: ["爱人错过", "带我去找夜生活", "给你一瓶魔法药水"],
      avatar: "image/gaowuren.jpg",
      achieveParas: [
        "单曲《爱人错过》抖音话题播放量超20亿，成为年度现象级热歌。",
        "2023年首次北流演唱会5000张票1分钟售罄，同年高雄巨蛋连开两场。",
        "第33届金曲奖最佳新人奖（提名），第34届年度歌曲提名（《又到天黑》）。",
      ],
    },
    {
      id: "taylor",
      name: "Taylor Swift",
      category: "western",
      tag: "同一张专辑里能讲好几种不同的心事。",
      heat: 10,
      trackCount: 9,
      songs: ["Anti-Hero", "Cruel Summer", "All Too Well (10 Minute Version)"],
      avatar: "image/Taylor.jpg",
      achieveParas: [
        "14座格莱美奖（包括4次年度专辑），是历史上唯一四封年度专辑的艺人。",
        "“The Eras Tour”巡演成为史上票房最高巡演（超10亿美元，2023-2024）。",
        "Spotify全球月度听众最高女歌手（破1.1亿），专辑《1989》销量超1000万张。",
      ],
    },
    {
      id: "lanadelrey",
      name: "Lana Del Rey",
      category: "western",
      tag: "复古电影感的嗓音，歌词充满好莱坞式悲剧与颓废浪漫，音乐画面如老胶片。",
      heat: 11,
      trackCount: 10,
      songs: ["Video Games", "Summertime Sadness", "Young and Beautiful", "Born to Die"],
      avatar: "image/Lana%20Del%20Rey.jpg",
      achieveParas: [
        "2020年专辑《Norman Fucking Rockwell!》获格莱美“最佳另类专辑”提名，被《滚石》评为“史上最伟大的500张专辑”之一。",
        "单曲《Summertime Sadness (Cedric Gervais Remix)》获格莱美最佳混音唱片奖。",
        "公告牌另类榜单史上拥有最多冠军单曲的女歌手（8首），风格定义了2010年代“悲伤复古美学”。",
      ],
    },
    {
      id: "billieilish",
      name: "Billie Eilish",
      category: "western",
      tag: "轻声呢喃与暗黑电子结合，歌词直指焦虑、成长与自我认同。",
      heat: 12,
      trackCount: 9,
      songs: ["Bad Guy", "What Was I Made For?", "Lovely", "Happier Than Ever"],
      avatar: "image/billie.jpeg",
      achieveParas: [
        "7座格莱美奖，包括第62届“年度制作”“年度专辑”“年度歌曲”“最佳新人”（史上最年轻横扫四大通类）。",
        "单曲《Bad Guy》公告牌百强单曲榜冠军，专辑《When We All Fall Asleep, Where Do We Go?》全球销量超400万。",
        "奥斯卡最佳原创歌曲奖（《What Was I Made For?》），2024年。",
      ],
    },
  ];

  var els = {};
  var state = {
    filter: "all",
    search: "",
    sort: "heat",
    currentTrackKey: null,
    activeAudioKey: null,
  };

  var globalAudio = null;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function trackTitle(song) {
    return typeof song === "string" ? song : song.title;
  }

  function trackAudio(song) {
    if (typeof song === "string") return "";
    return song.audio && String(song.audio).trim() ? String(song.audio).trim() : "";
  }

  function trackKey(singerId, songTitle) {
    return singerId + "::" + songTitle;
  }

  function initEls() {
    els.cardsRoot = $("#cards-root");
    els.filterBar = $("#filter-bar");
    els.searchInput = $("#search-input");
    els.sortSelect = $("#sort-select");
    els.toast = $("#toast");
    els.audioDock = $("#audio-dock");
    els.dockTitle = $("#dock-title");
    els.dockPause = $("#dock-pause");
    globalAudio = $("#global-audio");
    if (!globalAudio) {
      globalAudio = new Audio();
    }
  }

  function getFilteredList() {
    var q = state.search.trim().toLowerCase();
    return singers.filter(function (s) {
      if (state.filter !== "all" && s.category !== state.filter) return false;
      if (!q) return true;
      var nameHit = s.name.toLowerCase().indexOf(q) !== -1;
      var songHit = s.songs.some(function (song) {
        return trackTitle(song).toLowerCase().indexOf(q) !== -1;
      });
      return nameHit || songHit;
    });
  }

  function sortList(list) {
    var out = list.slice();
    if (state.sort === "heat") {
      out.sort(function (a, b) {
        return a.heat - b.heat;
      });
    } else if (state.sort === "tracks-desc") {
      out.sort(function (a, b) {
        return b.trackCount - a.trackCount;
      });
    } else if (state.sort === "name-asc") {
      out.sort(function (a, b) {
        return a.name.localeCompare(b.name, "zh-Hans-CN");
      });
    } else if (state.sort === "name-desc") {
      out.sort(function (a, b) {
        return b.name.localeCompare(a.name, "zh-Hans-CN");
      });
    }
    return out;
  }

  function playIconSvg() {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<polygon points="8,5 19,12 8,19" fill="currentColor" />' +
      "</svg>"
    );
  }

  function pauseIconSvg() {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="6" y="5" width="4" height="14" fill="currentColor" />' +
      '<rect x="14" y="5" width="4" height="14" fill="currentColor" />' +
      "</svg>"
    );
  }

  function hideDock() {
    if (els.audioDock) els.audioDock.classList.remove("is-visible");
  }

  function showDock(songTitle, singerName) {
    if (!els.audioDock) return;
    if (els.dockTitle) {
      els.dockTitle.innerHTML =
        '<span class="dock-line">《' +
        escapeHtml(songTitle) +
        '》</span><span class="dock-meta">' +
        escapeHtml(singerName) +
        "</span>";
    }
    els.audioDock.classList.add("is-visible");
  }

  function syncDockPauseLabel() {
    if (!els.dockPause || !globalAudio) return;
    els.dockPause.textContent = globalAudio.paused ? "继续" : "暂停";
  }

  function wireAudioElement() {
    if (!globalAudio || !globalAudio.addEventListener) return;
    globalAudio.addEventListener("ended", function () {
      state.activeAudioKey = null;
      hideDock();
      renderCards();
    });
    globalAudio.addEventListener("pause", function () {
      syncDockPauseLabel();
      if (!globalAudio.duration || globalAudio.currentTime === 0) return;
      renderCards();
    });
    globalAudio.addEventListener("play", function () {
      syncDockPauseLabel();
      renderCards();
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function renderTrackRows(s) {
    return s.songs
      .map(function (song) {
        var title = trackTitle(song);
        var audioSrc = trackAudio(song);
        var key = trackKey(s.id, title);
        var isPlayingRow = state.currentTrackKey === key;
        var isAudioThis = state.activeAudioKey === key;
        var audioPlaying = isAudioThis && globalAudio && !globalAudio.paused;
        var showPause = audioSrc && audioPlaying;
        var icon = showPause ? pauseIconSvg() : playIconSvg();
        var dataAudioAttr = audioSrc ? ' data-audio="' + escapeAttr(audioSrc) + '"' : "";
        return (
          '<li class="track-row' +
          (isPlayingRow ? " is-playing" : "") +
          '" data-track-key="' +
          escapeAttr(key) +
          '">' +
          '<span class="track-name">《' +
          escapeHtml(title) +
          "》</span>" +
          '<button type="button" class="play-btn"' +
          dataAudioAttr +
          ' data-singer="' +
          escapeAttr(s.name) +
          '" data-song="' +
          escapeAttr(title) +
          '" data-singer-id="' +
          escapeAttr(s.id) +
          '" title="演示播放" aria-label="演示《' +
          escapeAttr(title) +
          "》\">" +
          icon +
          "</button></li>"
        );
      })
      .join("");
  }

  function renderAchieveHtml(s) {
    var paras = s.achieveParas || [];
    return paras
      .map(function (p) {
        return '<p class="achieve-p">' + escapeHtml(p) + "</p>";
      })
      .join("");
  }

  function renderSectionFooter(s) {
    if (s.id !== "yyqx") {
      return "";
    }
    return (
      '<footer class="singer-section__foot">' +
      '<a class="foot-link" href="achievements.html#yiyangqianxi">影视与舞台等 · 组长实绩页</a>' +
      "</footer>"
    );
  }

  function sectionToneClass(s) {
    var t = toneById[s.id];
    if (t === undefined) t = 0;
    return "tone-" + t;
  }

  function renderSingerSection(s) {
    var achieveTitle =
      s.id === "yyqx" ? "音乐方向 · 实绩摘录" : "实绩摘录";
    return (
      '<section class="singer-section ' +
      sectionToneClass(s) +
      '" id="singer-' +
      escapeAttr(s.id) +
      '" data-singer-id="' +
      escapeAttr(s.id) +
      '" data-category="' +
      escapeAttr(s.category) +
      '">' +
      '<header class="singer-section__head">' +
      '<div class="singer-section__avatar">' +
      (s.avatar
        ? '<img src="' +
          escapeAttr(s.avatar) +
          '" alt="" width="72" height="72" loading="lazy" onerror="this.style.display=\'none\'">'
        : "") +
      "</div>" +
      '<div class="singer-section__intro">' +
      "<h2>" +
      escapeHtml(s.name) +
      "</h2>" +
      '<p class="singer-section__tag">' +
      escapeHtml(s.tag) +
      "</p></div></header>" +
      '<div class="singer-section__grid">' +
      '<div class="singer-section__col singer-section__col--tracks">' +
      '<h3 class="singer-section__coltitle">试听列表</h3>' +
      '<ul class="track-list">' +
      renderTrackRows(s) +
      "</ul></div>" +
      '<div class="singer-section__col singer-section__col--achieve">' +
      '<h3 class="singer-section__coltitle">' +
      escapeHtml(achieveTitle) +
      "</h3>" +
      '<div class="achieve-body">' +
      renderAchieveHtml(s) +
      "</div></div></div>" +
      renderSectionFooter(s) +
      "</section>"
    );
  }

  function renderCards() {
    var sorted = sortList(getFilteredList());

    if (!sorted.length) {
      els.cardsRoot.className = "singer-list-root singer-list-root--empty";
      els.cardsRoot.innerHTML =
        '<p class="empty-msg">没有匹配的人或歌，换个词试试。</p>';
      bindCardEvents();
      syncDockPauseLabel();
      return;
    }

    els.cardsRoot.className = "singer-list-root";
    els.cardsRoot.innerHTML = sorted.map(renderSingerSection).join("");
    bindCardEvents();
    syncDockPauseLabel();
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(els.toast._t);
    els.toast._t = setTimeout(function () {
      els.toast.classList.remove("is-visible");
    }, 3200);
  }

  function stopRealAudio() {
    if (globalAudio && !globalAudio.paused) {
      globalAudio.pause();
    }
    if (globalAudio) {
      globalAudio.removeAttribute("src");
      try {
        globalAudio.load();
      } catch (e) {}
    }
    state.activeAudioKey = null;
    hideDock();
  }

  function onPlayButtonClick(btn) {
    var singer = btn.getAttribute("data-singer");
    var song = btn.getAttribute("data-song");
    var sid = btn.getAttribute("data-singer-id");
    var src = (btn.getAttribute("data-audio") || "").trim();
    var key = trackKey(sid, song);

    if (src) {
      if (state.activeAudioKey === key && globalAudio && !globalAudio.paused) {
        globalAudio.pause();
        state.activeAudioKey = key;
        state.currentTrackKey = key;
        showToast("已暂停：《" + song + "》");
        renderCards();
        return;
      }
      stopRealAudio();
      state.currentTrackKey = key;
      state.activeAudioKey = key;
      globalAudio.src = src;
      var playPromise = globalAudio.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function () {
          state.activeAudioKey = null;
          state.currentTrackKey = key;
          showToast("无法播放该地址。");
          hideDock();
          renderCards();
        });
      }
      globalAudio.addEventListener(
        "error",
        function onErr() {
          globalAudio.removeEventListener("error", onErr);
          state.activeAudioKey = null;
          showToast("音频加载失败。");
          hideDock();
          renderCards();
        },
        { once: true }
      );
      showToast("正在播放：《" + song + "》 – " + singer);
      showDock(song, singer);
      renderCards();
      return;
    }

    if (globalAudio && !globalAudio.paused) {
      stopRealAudio();
    }
    state.currentTrackKey = key;
    showToast("演示：《" + song + "》 – " + singer);
    renderCards();
  }

  function bindCardEvents() {
    $all(".play-btn", els.cardsRoot).forEach(function (btn) {
      btn.addEventListener("click", function () {
        onPlayButtonClick(btn);
      });
    });

  }

  function syncFilterButtons() {
    $all("[data-filter]", els.filterBar).forEach(function (btn) {
      var v = btn.getAttribute("data-filter");
      btn.classList.toggle("is-active", v === state.filter);
    });
  }

  function onHashScroll() {
    if (window.location.hash === "#yiyangqianxi") {
      var el = document.getElementById("yiyangqianxi");
      if (el) {
        setTimeout(function () {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
  }

  function init() {
    initEls();
    wireAudioElement();

    if (els.dockPause) {
      els.dockPause.addEventListener("click", function () {
        if (!globalAudio) return;
        if (globalAudio.paused) {
          globalAudio.play();
        } else {
          globalAudio.pause();
        }
        syncDockPauseLabel();
        renderCards();
      });
    }

    els.filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.filter = btn.getAttribute("data-filter");
      syncFilterButtons();
      renderCards();
    });

    els.searchInput.addEventListener("input", function () {
      state.search = els.searchInput.value;
      renderCards();
    });

    els.sortSelect.addEventListener("change", function () {
      state.sort = els.sortSelect.value;
      renderCards();
    });

    syncFilterButtons();
    renderCards();
    window.addEventListener("hashchange", onHashScroll);
    onHashScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
