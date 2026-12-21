/**
 * Jeju 6-Day Transit Execution Map — Round 4 Verified Itinerary, Dining & Private Guide Data
 * Dates: 2026-12-17 (Thu) to 2026-12-22 (Tue)
 * Verified against Jeju official bus timetables (bus.jeju.go.kr), Kakao Map business hours,
 * KMA weather forecasts, and Jeju World Heritage / Korean Encyclopedia sources.
 * No personal/sensitive information included.
 */

window.JEJU_DATA = {
  tripTitle: '济州岛 6 天乘车执行图',
  tripSubtitle: '2026.12.17 – 12.22 · 逐段乘车与实景导航驾驶舱',

  emergencyContacts: [
    { label: '汉拿山灵室支所', phone: '064-747-9950', note: 'Day 4 08:30 查步道「정상운영」与 2.4km 公路开放' },
    { label: '汉拿山御里牧', phone: '064-713-9950', note: 'Day 4 确认 어리목 步道实时开放状态' },
    { label: '城山港开船查询', phone: '064-782-5671', note: '备线 064-782-5670（Day 2 08:10 必打）' },
    { label: '牛岛环岛巴士', phone: '064-782-2626', note: '确认当日运行方向与末班' },
    { label: '济州旅游热线', phone: '1330', note: '24 小时中韩英三语求助' }
  ],

  unverifiedReminders: [
    'Day 4 汉拿山 08:30 起床务必查官网实时步道（jeju.go.kr/hallasan/info/info/realtime.htm）确认 어리목 / 영실 均为「정상운영」。',
    '餐厅营业时间来自 Kakao Map，未逐家致电，临时休业/辣度调整需现场确认。',
    'Day 5 周一无 1100-1 雪花巴士；主方案走南岸纯公交（600 + 520 路），若腿疼切去山房山温泉需 510 → 서귀포버스터미널 换 202 路（选「사계(산방산 경유)」标 X 的班次才停 탄산온천，经山房山的车反而停不到温泉）。',
    '济州公交不收现金！两人各备一张 T-money 卡并提前充好现金；Day 6 春秋航空 12:30 起飞，08:15 坐 600 路 09:57 到机场。'
  ],

  universalOrderPhrases: [
    { label: '过敏', ko: '저는 ○○ 알레르기가 있어요.', zh: '我对 ○○ 过敏' },
    { label: '不辣', ko: '안 맵게 해 주세요.', zh: '请做不辣' },
    { label: '结账', ko: '계산할게요.', zh: '买单结账' }
  ],

  transitModes: {
    bus600: {
      label: '600 路机场大巴',
      shortLabel: '600 机场大巴',
      color: '#D97706',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#FEF3C7',
      badgeText: '#92400E',
      badgeBorder: '#F59E0B'
    },
    bus111: {
      label: '111 / 101 / 211 东线公交',
      shortLabel: '111/101/211 东线',
      color: '#0284C7',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#E0F2FE',
      badgeText: '#075985',
      badgeBorder: '#38BDF8'
    },
    bus202: {
      label: '202 西线沿海公交',
      shortLabel: '202 西线',
      color: '#0D9488',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#CCFBF1',
      badgeText: '#115E59',
      badgeBorder: '#2DD4BF'
    },
    bus240: {
      label: '1100-1 雪花巴士 / 240 雪线',
      shortLabel: '1100-1 / 240',
      color: '#DC2626',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#FEE2E2',
      badgeText: '#991B1B',
      badgeBorder: '#F87171'
    },
    walk: {
      label: '偶来小路 / 步行 / 环岛',
      shortLabel: '步行 / 偶来',
      color: '#15803D',
      dashArray: '7, 7',
      weight: 4,
      googleMode: 'walking',
      badgeBg: '#DCFCE7',
      badgeText: '#166534',
      badgeBorder: '#4ADE80'
    },
    ferry: {
      label: '牛岛轮渡',
      shortLabel: '轮渡',
      color: '#4F46E5',
      dashArray: '10, 6',
      weight: 4,
      googleMode: 'transit',
      badgeBg: '#E0E7FF',
      badgeText: '#3730A3',
      badgeBorder: '#818CF8'
    },
    taxi: {
      label: '打车推荐段',
      shortLabel: '打车推荐',
      color: '#475569',
      dashArray: '5, 6',
      weight: 4,
      googleMode: 'driving',
      badgeBg: '#F1F5F9',
      badgeText: '#334155',
      badgeBorder: '#94A3B8'
    }
  },

  hotels: {
    elin: {
      id: 'elin',
      nameZh: 'Hotel Elin Jeju（济州艾琳酒店）',
      shortName: 'Hotel Elin',
      nameKo: '엘린호텔',
      addressKo: '제주특별자치도 제주시 은남1길 4',
      areaZh: '济州市 · 莲洞/宝健路旁（距 수협제주도지회 站约 70m）',
      stayDays: 'Day 1 – Day 3（周四至周六退房寄存）',
      lat: 33.48932,
      lng: 126.49544
    },
    yeon: {
      id: 'yeon',
      nameZh: 'Hotel Yeon（西归浦延酒店）',
      shortName: 'Hotel Yeon',
      nameKo: '호텔연',
      addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
      areaZh: '西归浦旧城 · 前台 09:00–22:00 · 距 샛기정공원 步行 8–10 分钟',
      stayDays: 'Day 3 – Day 6（周六入住至周二退房）',
      lat: 33.24394,
      lng: 126.56212
    }
  },

  days: [
    /* ======================================================================
       DAY 1 · 周四 12/17
       ====================================================================== */
    {
      id: 'day1',
      dayNum: 1,
      date: '2026-12-17',
      weekday: '周四',
      shortDate: '12/17',
      title: '落地济州市 · 办卡安顿 + 海岸轻游/办公',
      baseHotelId: 'elin',
      weather: {
        temp: '6–10°C',
        condition: '午后转晴',
        rain: '0mm',
        wind: '微风',
        sunset: '17:28',
        level: 'good'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '济州公交不收现金！机场抵达层务必买 2 张 T-money 卡，各充 25,000 KRW 现金（支付宝/微信与 T-money 不互通，换乘识别有限）。'
        }
      ],
      legs: [
        {
          id: 'd1-leg1',
          stepNum: 1,
          time: '12:00 落地后',
          title: '济州机场 → Hotel Elin（买 T-money 卡 + 打车安顿）',
          mode: 'taxi',
          boarding: {
            zhName: '济州国际机场 1F 到达大厅出租车乘车点',
            koName: '제주국제공항',
            walkHint: '先在机场便利店（CU/GS25）买好 2 张 T-money 卡各充 25,000 KRW 现金，再出 3/4 号门打车',
            lat: 33.5066,
            lng: 126.4929
          },
          transit: {
            lineBadge: '出租车直达',
            directionKo: '제주시 연동 방면',
            directionZh: '往济州市莲洞方向（短途不绕路）',
            interval: '随时上车'
          },
          alighting: {
            zhName: 'Hotel Elin（济州艾琳酒店）',
            koName: '엘린호텔',
            duration: '约 10 分钟',
            fare: '约 6,000 KRW（≈ ¥30）',
            tmoneyHint: '打车可刷 T-money / 信用卡；到店先寄存行李或办理入住'
          },
          taxiPlanB: {
            duration: '约 10 分钟',
            costKrw: '~6,000 KRW',
            costCny: '≈ ¥30',
            note: '带大行李首选打车，比等公交快 20 分钟'
          },
          taxiCard: {
            destKo: '엘린호텔 (연동)',
            addressKo: '제주특별자치도 제주시 은남1길 4',
            destZh: 'Hotel Elin Jeju（莲洞宝健路旁）',
            noteKo: '기사님, 연동 엘린호텔로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '卡点：T-money 充值仅收韩元现金！提前备好至少 60,000 KRW 现金。'
          },
          notes: '到酒店放好行李后，步行 2–5 分钟即可在莲洞商圈吃午饭（紫菜包饭 / 猪肉汤饭 / 黑猪肉简餐）。',
          routeCoords: [
            [33.5066, 126.4929],
            [33.5015, 126.4915],
            [33.4952, 126.4902],
            [33.48932, 126.49544]
          ]
        },
        {
          id: 'd1-leg2',
          stepNum: 2,
          time: '14:00 方案 A',
          title: '远程办公：Waveless 海景咖啡 或 A\'BOUT 莲洞店',
          mode: 'taxi',
          optionTag: '方案 A · 远程办公',
          boarding: {
            zhName: 'Hotel Elin 门口',
            koName: '엘린호텔',
            walkHint: '选 A\'BOUT COFFEE 莲洞店直接步行 3 分钟；去海边 Waveless 打车 10 分钟',
            lat: 33.48932,
            lng: 126.49544
          },
          transit: {
            lineBadge: '打车 10 分钟 / 步行 3 分钟',
            directionKo: '도두·이호 해안도로 방면',
            directionZh: '往梨湖木马海滩方向（Waveless）',
            interval: '随叫随走'
          },
          alighting: {
            zhName: 'Waveless 海景咖啡（梨湖木马海滩旁）',
            koName: '웨이브리스',
            duration: '约 10 分钟',
            fare: '约 8,000 KRW（≈ ¥40）',
            tmoneyHint: '备选：A\'BOUT COFFEE 莲洞店（에이바우트커피 연동점）步行 3 分钟零交通费'
          },
          taxiPlanB: {
            duration: '约 10 分钟',
            costKrw: '~8,000 KRW',
            costCny: '≈ ¥40',
            note: '海边办公视野开阔，回莲洞同样打车 10 分钟'
          },
          taxiCard: {
            destKo: '웨이브리스 카페',
            addressKo: '제주특별자치도 제주시 도리로 106',
            destZh: 'Waveless 海景咖啡（梨湖木马旁）',
            noteKo: '기사님, 이호해변 근처 웨이브리스 카페로 가주세요.'
          },
          gateAlert: null,
          notes: '下午若需视频会议，建议莲洞 A\'BOUT COFFEE（Wi-Fi 稳、插座多）或 Waveless 二楼窗位。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.4922, 126.4760],
            [33.4962, 126.4625],
            [33.4981, 126.4533]
          ]
        },
        {
          id: 'd1-leg3',
          stepNum: 3,
          time: '15:30 方案 B',
          title: '半天轻游：梨湖木马红白灯塔 → 道头海水汗蒸幕看 17:28 日落',
          mode: 'taxi',
          optionTag: '方案 B · 轻游泡汤',
          boarding: {
            zhName: '梨湖木马海滩（红白小马灯塔）',
            koName: '이호테우해수욕장',
            walkHint: '从 Hotel Elin 打车 10 分钟到红白灯塔，拍完照顺路打车 5 分钟去道头海水汗蒸幕',
            lat: 33.4979,
            lng: 126.4525
          },
          transit: {
            lineBadge: '海岸短途打车',
            directionKo: '도두해수파크 방면',
            directionZh: '沿海岸往东去道头海水汗蒸幕',
            interval: '随时打车'
          },
          alighting: {
            zhName: '道头海水汗蒸幕（看 17:28 日落）',
            koName: '도두해수파크',
            duration: '约 5 分钟',
            fare: '起步价 ~4,800 KRW（≈ ¥24）',
            tmoneyHint: '海景汤池直面飞机起降与落日海面，驱散冬日寒气'
          },
          taxiPlanB: {
            duration: '约 5–10 分钟',
            costKrw: '4,800–7,500 KRW',
            costCny: '≈ ¥24–38',
            note: '汗蒸结束后打车 10 分钟回 Hotel Elin / 莲洞宝健路'
          },
          taxiCard: {
            destKo: '도두해수파크',
            addressKo: '제주특별자치도 제주시 서해안로 236',
            destZh: '道头海水汗蒸幕（海景泡汤）',
            noteKo: '기사님, 도두해수파크로 가주세요.'
          },
          gateAlert: {
            level: 'info',
            text: '12/17 日落约 17:28，建议 16:40 前抵达海边或汗蒸幕窗位。'
          },
          notes: '红白灯塔海风大注意戴帽；泡完汤刚好回莲洞吃晚餐。',
          routeCoords: [
            [33.4979, 126.4525],
            [33.5018, 126.4590],
            [33.5048, 126.4673]
          ]
        },
        {
          id: 'd1-leg4',
          stepNum: 4,
          time: '18:30 – 21:30',
          title: '莲洞宝健路步行圈：Olive Young 采购 + 准备明日牛岛物资',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Elin',
            koName: '엘린호텔',
            walkHint: '出酒店门即莲洞核心商圈，全程步行 3–8 分钟',
            lat: 33.48932,
            lng: 126.49544
          },
          transit: {
            lineBadge: '步行逛街',
            directionKo: '누웨마루거리 (바오젠거리)',
            directionZh: '往莲洞步行街 / Olive Young 方向',
            interval: '步行 3–8 分钟'
          },
          alighting: {
            zhName: '莲洞步行街（宝健路）',
            koName: '누웨마루거리',
            duration: '步行 3 分钟',
            fare: '免费',
            tmoneyHint: '提前备好防风外套、暖宝宝；检查 T-money 余额'
          },
          taxiPlanB: {
            duration: '步行即可',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '就在酒店隔壁街区，无需打车'
          },
          taxiCard: {
            destKo: '엘린호텔 (연동)',
            addressKo: '제주특별자치도 제주시 은남1길 4',
            destZh: '返回 Hotel Elin 酒店',
            noteKo: '기사님, 연동 엘린호텔로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '睡前检查：明天 07:45 起床，08:10 致电城山港 064-782-5671 确认开船；护照原件与 T-money 放进随身小包！'
          },
          notes: '明天成山风速约 8 m/s、阵风约 12 m/s（多云），务必带防风外套和帽子。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.4882, 126.4912],
            [33.4869, 126.4902]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 2 · 周五 12/18 · 牛岛 + 城山日出峰（Round 2 & 3 核定版）
       ====================================================================== */
    {
      id: 'day2',
      dayNum: 2,
      date: '2026-12-18',
      weekday: '周五',
      shortDate: '12/18',
      title: '东线核定版：牛岛逆时针环岛 + 城山日出峰',
      baseHotelId: 'elin',
      weather: {
        temp: '5–11°C',
        condition: '多云 · 海风较大',
        rain: '0mm',
        wind: '均风 8 m/s · 阵风 12 m/s',
        sunset: '17:26',
        level: 'warn'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '08:10 房间先打 064-782-5670 / 5671 确认牛岛开船！08:20 看 Naver Map 111 路实时位置。带护照原件、T-money、防风外套。'
        },
        {
          level: 'info',
          text: '停航备选：照样去城山 → 城山日出峰 → 가시아방국수 午餐（10:00–20:30，最后点单 19:50）→ 광치기 海滩 → 晚餐改莲洞 만선바다 青花鱼刺身（12:00–22:00）。主方案取消咸德（16:33 班次 17:23 才到，已近 17:26 日落）。'
        }
      ],
      legs: [
        {
          id: 'd2-leg1',
          stepNum: 1,
          time: '08:50 – 09:08',
          title: '出门快买早餐（담김밥/便利店）→ 打车直达济州客运总站',
          mode: 'taxi',
          boarding: {
            zhName: 'Hotel Elin → 담김밥 / 便利店（直线 120m）',
            koName: '담김밥',
            walkHint: '08:50 出门，5 分钟内快手拿早餐（담김밥 삼무로9길 39 或楼下便利店）；08:55 准时上出租车去总站（约 2.8km，留足 13–15 分钟早高峰余量，09:08 前到）',
            lat: 33.48932,
            lng: 126.49544
          },
          transit: {
            lineBadge: '5 分钟快买早餐 + 打车 13–15 分钟',
            directionKo: '제주버스터미널 방면',
            directionZh: '往济州客运总站（双保险：冲 09:10 的 111 路；慢 3 分钟无痛接 09:19 101 / 09:30 211）',
            interval: '08:55 必须上出租车'
          },
          alighting: {
            zhName: '济州客运总站（제주버스터미널）',
            koName: '제주버스터미널',
            duration: '约 13–15 分钟（留足早高峰余量）',
            fare: '约 6,000 KRW（≈ ¥30）',
            tmoneyHint: '济州公交禁止车内饮食！若改坐 09:30 211 路，在总站从容吃完再上车'
          },
          taxiPlanB: {
            duration: '约 13–15 分钟',
            costKrw: '~6,000 KRW',
            costCny: '≈ ¥30',
            note: '08:55 上车稳冲 09:10 的 111 路；错过即无缝接 09:30 的 211 路（10:43 到港稳坐 11:30 船，景点零丢失）'
          },
          taxiCard: {
            destKo: '제주버스터미널',
            addressKo: '제주특별자치도 제주시 서광로 174',
            destZh: '济州客运总站（乘 111/101/211 路）',
            noteKo: '기사님, 제주버스터미널로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '时间闸门：08:55 没拿到紫菜包饭立刻转便利店或去总站买！08:55 上出租车→冲 09:10 的 111；万一慢几分钟直接接 09:30 的 211（10:43 到港稳坐 11:30 船，余量 47 分钟）'
          },
          dining: [
            {
              mealTag: 'D2 早餐 · 打包',
              nameZh: '담김밥 紫菜包饭（直线 120m）',
              nameKo: '담김밥',
              addressKo: '제주시 삼무로9길 39',
              hours: '周五 08:30–18:00',
              orderKo: '기본김밥 한 줄, 소불고기김밥 한 줄 포장해 주세요.',
              orderZh: '原味、烤牛肉紫菜包饭各一条，打包。约 ₩9,500',
              howToEat: '到客运总站趁热吃一部分，没吃完的封好，公交车上别吃。'
            }
          ],
          notes: '注意 326 路常规班次已停运，从酒店去总站直接打车最稳。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.4945, 126.5020],
            [33.4996, 126.5146]
          ]
        },
        {
          id: 'd2-leg2',
          stepNum: 2,
          time: '09:10 – 10:26',
          title: '济州客运总站 → 城山港（09:10 坐 111 路；备选 101 / 211）',
          mode: 'bus111',
          boarding: {
            zhName: '济州客运总站（东线急行/干线站台）',
            koName: '제주버스터미널',
            walkHint: '总站 09:10（111）、09:19（101）、09:30（211）、09:50（111）连着发车，到站坐最先来的！',
            lat: 33.4996,
            lng: 126.5146
          },
          transit: {
            lineBadge: '111 路急行（备选 09:19 101 / 09:30 211）',
            directionKo: '성산항 방면',
            directionZh: '往城山港方向（101 到 성산항입구 约 10:43 再走几分钟；211 10:43 直达城山港）',
            interval: '09:10 / 09:19 / 09:30 连发'
          },
          alighting: {
            zhName: '城山港客运站（성산항）',
            koName: '성산항',
            duration: '约 76 分钟（10:26 抵达）',
            fare: '约 3,000 KRW（刷 T-money）',
            tmoneyHint: '急行大巴前门上车刷卡、后门下车务必再刷一次卡！不收现金'
          },
          taxiPlanB: {
            duration: '约 55 分钟',
            costKrw: '~45,000 KRW',
            costCny: '≈ ¥230',
            note: '111/101/211 班次极密，优先坐公交即可'
          },
          taxiCard: {
            destKo: '성산항 여객터미널',
            addressKo: '제주특별자치도 서귀포시 성산읍 성산등용로 112-7',
            destZh: '城山港客运码头（坐船去牛岛）',
            noteKo: '기사님, 우도 배 타는 성산항으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '10:26 到城山港后：去程、回程各填 1 份乘船申报单（共 2 份），出示护照原件买往返船票（约 ₩11,000/人）！'
          },
          notes: '111 总站 09:10 → 城山港 10:26；若坐 09:30 的 211，10:43 到城山港仍能赶上 11:00 船。',
          routeCoords: [
            [33.4996, 126.5146],
            [33.4790, 126.5850],
            [33.4520, 126.6780],
            [33.4480, 126.7850],
            [33.4590, 126.8750],
            [33.47131, 126.93044]
          ]
        },
        {
          id: 'd2-leg3',
          stepNum: 3,
          time: '11:00 – 14:30',
          title: '11:00 牛岛轮渡 → 逆时针环岛巴士（黑沙滩 → 해광식당 → 블랑로쉐 → 13:33 回港）',
          mode: 'ferry',
          boarding: {
            zhName: '城山港码头 → 牛岛（천진항 / 하우목동항）',
            koName: '성산항 여객터미널',
            walkHint: '11:00 上船（赶不上坐 11:30），买票时用英文问：“Which port does this ferry arrive at, and which port for the 14:30 return?”（靠天津港 Cheonjin 还是下牛木洞港 Haumokdong）。11:15–11:20 靠岸（车先下人后下），买红色环岛巴士票（约 ₩10,000，每 20 分一班）',
            lat: 33.4735,
            lng: 126.9344
          },
          transit: {
            lineBadge: '牛岛轮渡 + 红色逆时针环岛巴士',
            directionKo: '검멀레(黑沙滩) → 하고수동(午餐) → 서빈백사(白沙滩)',
            directionZh: '逆时针：11:30 天津港上车(11:45 到黑沙滩) → 12:25 上车(12:33 到下古水洞) → 13:33 上车回港',
            interval: '轮渡约 30 分；巴士每 20 分（下古水洞 :13/:33/:53）'
          },
          alighting: {
            zhName: '14:30 坐船离岛返回城山港（备选 15:00）',
            koName: '우도 천진항',
            duration: '船程 15 分钟 · 岛上约 3 小时',
            fare: '往返船票 ~₩11,000 + 环岛巴士 ~₩10,000',
            tmoneyHint: '买巴士票时用英文问：“Which direction does the tour bus go today? Black Sand Beach first?”（或把屏幕指给售票员看：오늘 버스 어느 방향으로 돌아요?）；车票绕回购票港即收走'
          },
          taxiPlanB: {
            duration: '船+环岛巴士',
            costKrw: '合计 ~21,000 KRW/人',
            costCny: '≈ ¥108/人',
            note: '两港轮流发船，若 14:30 不从你的港口走就等 15:00，切勿跨港追船'
          },
          taxiCard: {
            destKo: '우도 천진항 (성산항 배)',
            addressKo: '제주특별자치도 제주시 우도면 연평리',
            destZh: '牛岛天津港（坐船回城山港）',
            noteKo: '기사님, 성산항 가는 배 타는 항구로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '离岛硬闸门：赶 14:30 船在하고수동首推 13:33 上车（顺看白沙滩），最晚必须 13:45 到站台坐 13:53 班次直接回港！冬季末班船按 17:00 算，切勿碰末班。'
          },
          dining: [
            {
              mealTag: 'D2 午餐 · 海鲜（12:38–13:15）',
              nameZh: '우도해광식당（下古水洞）',
              nameKo: '우도해광식당',
              addressKo: '제주시 우도면 하고수길 69',
              hours: '周五 09:30–20:00',
              orderKo: '보말전복톳칼국수 하나, 우도성게비빔밥 하나 주세요.',
              orderZh: '海螺鲍鱼羊栖菜刀削面、海胆拌饭各一。约 ₩34,000',
              howToEat: '先喝鲜汤再吃面；海胆拌饭轻轻拌匀，先别急着加辣酱。'
            },
            {
              mealTag: 'D2 甜品 · 外带（13:15–13:28）',
              nameZh: '블랑로쉐 花生冰淇淋',
              nameKo: '블랑로쉐',
              addressKo: '제주시 우도면 우도해안길 783',
              hours: '11:00–17:00',
              orderKo: '땅콩아이스크림 하나 포장해 주세요.',
              orderZh: '花生冰淇淋一份，外带边走边看下古水洞海滩。',
              howToEat: '13:28 前务必回到 하고수동 站台等 13:33 巴士！'
            },
            {
              mealTag: '停航备选午餐',
              nameZh: '가시아방국수（城山）',
              nameKo: '가시아방국수',
              addressKo: '서귀포시 성산읍 섭지코지로 10',
              hours: '周五 10:00–20:30（最后点单 19:50）',
              orderKo: '커플세트 하나 주세요.',
              orderZh: '双人套餐一份（₩36,000），或点猪肉汤面 + 拌面各一（₩18,000）。直接把「给店员看」页面亮出来即可。',
              howToEat: '仅当 08:10 确认牛岛停航时启用，吃完去 광치기 海滩。'
            }
          ],
          guide: {
            placeTitle: '牛岛 · 双色沙滩与海女文化',
            whatToSee: '一天看两种沙。黑沙滩来自火山岩，白沙滩是海里的红藻石（홍조단괴，韩国天然纪念物第 438 号），不是珊瑚。',
            howToSee: '在 검멀레 先抬头看崖壁的层理，再下到沙滩回望。到 서빈백사 蹲下看，颗粒圆得像爆米花。别带走，法律禁止。',
            history: '岛形像卧牛，所以叫牛岛。这里也是海女的岛，她们不背氧气瓶，出水时那声哨音叫“숨비소리”。济州海女文化 2016 年列入联合国非遗。'
          },
          notes: '13:33 上车后：从 천진항 来的 13:45 在 서빈백사 下车看 20 分钟 → 14:05 上车 → 14:10 到港；从 하우목동항 来的 13:40 到港后步行 15 分钟看白沙滩，14:05 折返。若当日改顺时针，则先下古水洞吃饭再去黑沙滩。',
          routeCoords: [
            [33.4735, 126.9344],
            [33.4927, 126.9517],
            [33.4984, 126.9665],
            [33.5138, 126.9585],
            [33.50948, 126.94293],
            [33.4927, 126.9517]
          ]
        },
        {
          id: 'd2-leg4',
          stepNum: 4,
          time: '14:45 – 16:15',
          title: '城山港打车 5 分钟 → 城山日出峰（15:45 下山，16:15 前出园）',
          mode: 'taxi',
          boarding: {
            zhName: '城山港客运码头出口',
            koName: '성산항',
            walkHint: '14:45 下船走出码头即打车，5 分钟直达城山日出峰入口（门票 ₩5,000）',
            lat: 33.4735,
            lng: 126.9344
          },
          transit: {
            lineBadge: '短途打车 5 分钟',
            directionKo: '성산일출봉 방면',
            directionZh: '往城山日出峰正门（登顶往返约 60 分钟，不爬可走海岸步道）',
            interval: '随时打车'
          },
          alighting: {
            zhName: '城山日出峰（성산일출봉）',
            koName: '성산일출봉',
            duration: '车程 5 分钟 · 游览至 16:15',
            fare: '起步价 ~4,800 KRW + 登顶门票 ₩5,000',
            tmoneyHint: '左侧免费海岸线，右侧收费登顶线看碗状火山口'
          },
          taxiPlanB: {
            duration: '约 5 分钟',
            costKrw: '~4,800 KRW',
            costCny: '≈ ¥24',
            note: '打车最快省力，给登顶留足时间'
          },
          taxiCard: {
            destKo: '성산일출봉',
            addressKo: '제주특별자치도 서귀포시 성산읍 일출로 284-12',
            destZh: '城山日出峰入口',
            noteKo: '기사님, 성산일출봉 입구로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '硬闸门：15:45 必须开始下山，16:15 前出园，16:25 走到 성산일출봉입구 站等 16:33 的 101 路！'
          },
          guide: {
            placeTitle: '城山日出峰 · 约 5000–6700 年前的海底火山',
            whatToSee: '山顶没有尖峰，是一只边缘带齿的大碗。海水遇上岩浆，炸出了它。',
            howToSee: '上山走登顶道，途中回头看城山镇和连岛的沙洲。15:45 往下走。海浪切开的崖壁，要到山脚海岸一侧看。',
            history: '济州世界遗产本部 2024 年研究显示它只有约 5000–6700 岁（至少三次喷发）。旁边的 터진목 沙滩，是 4·3 事件中城山居民遇害的地方，如今立有纪念雕塑，路过时请放低声音。'
          },
          notes: '想顺路看咸德需坐 15:38 班次且放弃登顶，今天多云不推荐，直接按主方案走。',
          routeCoords: [
            [33.4735, 126.9344],
            [33.4655, 126.9362],
            [33.4589, 126.9425]
          ]
        },
        {
          id: 'd2-leg5',
          stepNum: 5,
          time: '16:33 – 18:30',
          title: '16:33 坐 101 路返程 → 莲洞晚餐 영락마을회관국수',
          mode: 'bus111',
          boarding: {
            zhName: '城山日出峰入口站东侧（성산일출봉입구[동] · 往济州市）',
            koName: '성산일출봉입구[동]',
            walkHint: '16:25 到东侧站台（성산일출봉입구[동]），核对是往 제주시（济州市）方向！',
            lat: 33.46272,
            lng: 126.93303
          },
          transit: {
            lineBadge: '16:33 坐 101 路（备选 16:40 211 / 16:55 111）',
            directionKo: '제주버스터미널 방면',
            directionZh: '往济州客运总站方向（101 17:59 到；211 17:50 到；111 18:06 到）',
            interval: '16:33 / 16:40 / 16:55 连续三班'
          },
          alighting: {
            zhName: '济州客运总站 → 打车 15 分钟回莲洞吃晚餐',
            koName: '영락마을회관국수 연동본점',
            duration: '公交约 85 分钟 + 打车回莲洞约 15 分钟',
            fare: '公交 ~3,000 KRW + 打车 ~6,000 KRW',
            tmoneyHint: '上下车均刷 T-money；18:30 到 영락마을회관국수（午休 14:00–17:00，晚市开到 23:00）'
          },
          taxiPlanB: {
            duration: '约 55 分钟直回莲洞',
            costKrw: '~45,000 KRW',
            costCny: '≈ ¥230',
            note: '16:33 / 16:40 / 16:55 三班连发，坐公交非常稳'
          },
          taxiCard: {
            destKo: '영락마을회관국수 연동본점',
            addressKo: '제주특별자치도 제주시 신대로16길 37-1',
            destZh: '永乐村会馆汤面 莲洞总店（晚餐）',
            noteKo: '기사님, 연동 영락마을회관국수로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '防坐反车：认准车头方向 제주시 / 제주버스터미널，切勿坐成往西归浦方向的车！'
          },
          dining: [
            {
              mealTag: 'D2 晚餐 · 本地平民面（18:30）',
              nameZh: '영락마을회관국수 연동본점',
              nameKo: '영락마을회관국수 연동본점',
              addressKo: '제주시 신대로16길 37-1',
              hours: '周五 08:00–23:00（午休 14:00–17:00）',
              orderKo: '몸고기국수 하나, 비빔고기국수 하나 주세요.',
              orderZh: '马尾藻猪肉汤面、拌面各一。约 ₩24,000',
              howToEat: '“몸”是马尾藻，本地人办喜事常煮。先喝原汤，再加辣粉。'
            },
            {
              mealTag: '停航备选晚餐 · 青花鱼刺身',
              nameZh: '만선바다（莲洞）',
              nameKo: '만선바다',
              addressKo: '제주시 삼무로1길 6',
              hours: '周五 12:00–22:00',
              orderKo: '고등어회 작은 거 하나 주세요.',
              orderZh: '青花鱼刺身小份（₩60,000）。',
              howToEat: '用海苔包着米饭和青花鱼刺身蘸特调酱汁吃。'
            }
          ],
          notes: '吃完步行回 Hotel Elin 整理行李，明早周六退房寄存行李。',
          routeCoords: [
            [33.46272, 126.93303],
            [33.4590, 126.8750],
            [33.4480, 126.7850],
            [33.4520, 126.6780],
            [33.4790, 126.5850],
            [33.4996, 126.5146],
            [33.48932, 126.49544]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 3 · 周六 12/19 · 09:00 起床版 · 涯月 + 挟才，17:27 600 路搬去西归浦
       ====================================================================== */
    {
      id: 'day3',
      dayNum: 3,
      date: '2026-12-19',
      weekday: '周六',
      shortDate: '12/19',
      title: '换酒店日：09:00 起床 → 顺风走涯月·挟才 + 17:27 600 路南下（19:05 到酒店）',
      baseHotelId: 'yeon',
      weather: {
        temp: '6–8°C · 7级阵风',
        condition: '6–8°C · 7级阵风 · 韩国气象厅报下午 60% 有雨 / Open-Meteo 报无雨（带伞，晴逛海滩/雨进恒温双龙溶洞，汉谭→郭支 100% 顺风）',
        rain: '两源分歧：韩国气象厅下午 60% 有雨 / Open-Meteo 无雨（务必带伞）',
        wind: '北偏东阵风 7 级（汉谭 → 郭支 100% 顺风）',
        sunset: '17:26',
        level: 'warn'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '晨间顺排：09:00 起床（最晚 09:15，硬上限 09:30）→ 09:40 先在 Hotel Elin 退房寄行李 → 09:45 无情解酒汤早餐 → 10:20 门口打车去五日市场站 → 赶 10:43 202 路。'
        },
        {
          level: 'warn',
          text: '天气两源分歧：6–8°C · 7级阵风 · 韩国气象厅报下午 60% 有雨 / Open-Meteo 报无雨。务必带伞与防风外套！汉谭 → 郭支 100% 顺风不吹脸，下午挟才视天气二选一：晴逛海滩 / 雨进翰林公园恒温双龙溶洞。'
        },
        {
          level: 'critical',
          text: '撤离红线：推荐 15:24 坐 202 路离开挟才（余量 32 分钟稳赶 17:27 600 路）；最晚 15:39 那班（余量 17 分，15:54 来不及）；打车回酒店最晚 16:15 走。错过 17:27 可查 Naver 约 18:17 班次或打车直达（前台开到 22:00）。'
        }
      ],
      legs: [
        {
          id: 'd3-leg1',
          stepNum: 1,
          time: '09:40 – 10:35',
          title: '09:40 Hotel Elin 退房寄存 → 09:45 무정해장국 早餐 → 10:20 门口打车去五日市场站',
          mode: 'taxi',
          boarding: {
            zhName: 'Hotel Elin 退房 → 无情解酒汤早餐',
            koName: '무정해장국',
            walkHint: '09:00 起床（最晚 09:15，硬上限 09:30）→ 09:40 先在 Hotel Elin 退房并将大件行李寄存在前台 → 09:45 步行 240m 到 무정해장국 吃早餐 → 10:20 直接从早餐店门口打车去 제주민속오일장 站（不用回酒店！）',
            lat: 33.49087,
            lng: 126.49340
          },
          transit: {
            lineBadge: '先退房寄存 + 早餐 + 10:20 门口打车 10 分',
            directionKo: '제주민속오일장 정류장 (한림 방면)',
            directionZh: '吃完直接从 무정해장국 门口打车去五日市场站上 202 西行，零折返最顺',
            interval: '10:35 前到达五日市场站'
          },
          alighting: {
            zhName: '五日市场站（제주민속오일장）',
            koName: '제주민속오일장',
            duration: '打车约 10 分钟',
            fare: '约 6,000 KRW（≈ ¥30）',
            tmoneyHint: '确认站台是往 한림（翰林）/ 애월（涯月）西行方向'
          },
          taxiPlanB: {
            duration: '约 10 分钟',
            costKrw: '~6,000 KRW',
            costCny: '≈ ¥30',
            note: '直接从无情解酒汤门口打车，不走回头路，稳接 10:43（备选 11:03）202 路'
          },
          taxiCard: {
            destKo: '제주민속오일장 버스정류장 (한림방면)',
            addressKo: '제주특별자치도 제주시 오일장서길 26',
            destZh: '济州民俗五日市场公交站（坐 202 路往翰林）',
            noteKo: '기사님, 202번 타는 제주민속오일장 정류장(한림 방면)으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '晨间顺排：09:00 起床（最晚 09:15，硬上限 09:30）→ 09:40 先在 Hotel Elin 退房寄行李 → 09:45 无情解酒汤早餐 → 10:20 门口打车去五日市场站 → 赶 10:43 202 路。'
          },
          waypoints: [
            {
              tag: '早餐步行 240m',
              nameZh: '无情解酒汤（무정해장국）',
              nameKo: '무정해장국',
              nameEn: 'Mujeong Haejangguk',
              addressKo: '제주특별자치도 제주시 신대로10길 29',
              lat: 33.49087,
              lng: 126.49340,
              travelMode: 'walking',
              note: '周六 06:00–15:00 · 09:45–10:15 吃热乎牛肉解酒汤，10:20 直接门口打车去五日市场站'
            },
            {
              tag: '202 西行站台',
              nameZh: '济州民俗五日市场站北侧',
              nameKo: '제주민속오일장[북]',
              nameEn: 'Jeju Folk 5-Day Market Stop [North]',
              addressKo: '제주특별자치도 제주시 오일장서길 26',
              lat: 33.49367,
              lng: 126.47846,
              travelMode: 'driving',
              note: '10:35 前抵达，认准 한림 / 애월 西行方向，赶 10:43（备选 11:03）202 路'
            }
          ],
          dining: [
            {
              mealTag: 'D3 早餐 · 牛肉解酒汤（09:45–10:15）',
              nameZh: '무정해장국（距酒店 240m）',
              nameKo: '무정해장국',
              addressKo: '제주시 신대로10길 29',
              hours: '周六 06:00–15:00',
              orderKo: '소고기해장국 두 그릇 주세요. 다대기는 따로 주세요.',
              orderZh: '牛肉解酒汤两碗，辣酱分开放。约 ₩20,000',
              howToEat: '先喝清汤，再分次加辣酱，最后泡饭。不想吃血块用英文说：“No blood pudding, please.”（或指给店员看：선지는 빼 주세요）。'
            }
          ],
          notes: '先退房寄存再吃早饭，10:20 直接从 무정해장국 门口打车去五日市场站，省去走回酒店折返。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.49087, 126.49340],
            [33.4920, 126.4820],
            [33.49367, 126.47846]
          ]
        },
        {
          id: 'd3-leg2',
          stepNum: 2,
          time: '10:43 – 11:22',
          title: '五日市场站 → 涯月汉谭洞（10:43 坐 202 路，备选 11:03）',
          mode: 'bus202',
          boarding: {
            zhName: '济州民俗五日市场站北侧（제주민속오일장[북] · 往翰林）',
            koName: '제주민속오일장[북]',
            walkHint: '10:43 上 202 路（备选 11:03），全天 15–20 分钟一班',
            lat: 33.49367,
            lng: 126.47846
          },
          transit: {
            lineBadge: '202 路 西线沿海公交',
            directionKo: '한림 / 고산 방면',
            directionZh: '往涯月 / 翰林 / 高山方向（西行）',
            interval: '15–20 分钟一班（10:43 / 11:03）'
          },
          alighting: {
            zhName: '汉谭洞站（한담동）',
            koName: '한담동',
            duration: '约 39 分钟（约 11:22 抵达）',
            fare: '1,150 KRW（刷 T-money）',
            tmoneyHint: '上车下车均刷 T-money，保留换乘记录'
          },
          taxiPlanB: {
            duration: '约 25 分钟',
            costKrw: '~20,000 KRW',
            costCny: '≈ ¥100',
            note: '202 路班次很密，坐公交即可'
          },
          taxiCard: {
            destKo: '애월 한담해안산책로',
            addressKo: '제주특별자치도 제주시 애월읍 애월로1길 26-4',
            destZh: '涯月汉谭海岸散步路',
            noteKo: '기사님, 애월 한담동(한담해안산책로)으로 가주세요.'
          },
          gateAlert: null,
          notes: '11:22 抵达汉谭洞，下车立刻顺风开始走汉谭海岸步道。',
          routeCoords: [
            [33.49367, 126.47846],
            [33.4910, 126.4450],
            [33.4835, 126.3950],
            [33.4705, 126.3480],
            [33.46264, 126.31269]
          ]
        },
        {
          id: 'd3-leg3',
          stepNum: 3,
          time: '11:22 – 12:45',
          title: '顺风走偶来 15-B：汉谭海岸步道 → 郭支 + 涯月 4 家精选咖啡厅',
          mode: 'walk',
          boarding: {
            zhName: '한담동 → 汉谭海岸步道入口（100% 顺风起点）',
            koName: '한담해안산책로',
            walkHint: '6–8°C 北偏东 7 级阵风，按「汉谭洞 → 郭支」走 100% 顺风不吹脸！沿水边约 1.2km 走到 곽지해수욕장，途中挑 1 家精选海景咖啡躲风暖身',
            lat: 33.46264,
            lng: 126.31269
          },
          transit: {
            lineBadge: '偶来 15-B 顺风徒步 + 海景咖啡',
            directionKo: '한담동 → 곽지해수욕장',
            directionZh: '100% 顺风不吹脸 + 零回头路，海一直在右手边，跟橙色偶来标记走',
            interval: '步行 + 咖啡约 1 小时 20 分'
          },
          alighting: {
            zhName: '郭支海水浴场公交站（곽지해수욕장）',
            koName: '곽지해수욕장',
            duration: '约 12:45 走到郭支站等 12:49 的 202 路',
            fare: '步道免费',
            tmoneyHint: '走完顺路在 곽지해수욕장 站直接上 202 去挟才，零回头路'
          },
          taxiPlanB: {
            duration: '全程平缓顺风步行',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '若风太大或飘雨可直接在咖啡厅多坐一会儿，再打车 5 分钟到郭支站或直奔挟才'
          },
          taxiCard: {
            destKo: '해지개카페 (애월)',
            addressKo: '제주특별자치도 제주시 애월읍 애월북서길 52',
            destZh: 'Haejigae 涯月海景咖啡',
            noteKo: '기사님, 애월 해지개카페로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '天气提醒：6–8°C、7 级阵风（韩国气象厅报下午 60% 有雨 / Open-Meteo 报无雨，备伞）。汉谭洞 → 郭支 100% 顺风不吹脸；点下方「咖啡 4」挑室内海景位避风暖身！'
          },
          cafes: [
            {
              tag: '韩屋海景 · 避风首选',
              nameZh: '海之崖咖啡',
              nameKo: '해지개카페',
              nameEn: 'Haejigae Cafe',
              addressKo: '제주특별자치도 제주시 애월읍 애월북서길 52',
              hours: '周六 09:00–21:00（最后点单 20:20）',
              budget: '人均 ₩12,000–18,000（≈ ¥60–90）',
              signature: '海之崖黑芝麻拿铁（흑임자라떼 ₩10,000）、玄武岩面包（현무암빵）、蒜香法棍（마농바게트）。',
              pitfall: '饮品偏贵（美式 ₩7,500+），但 1–2 楼室内落地窗空间大、座位充足，7 级大风天最适合躲进室内暖和看海。',
              lat: 33.46421,
              lng: 126.30896
            },
            {
              tag: '经典地标 · 紧贴步道',
              nameZh: '春日咖啡',
              nameKo: '봄날카페',
              nameEn: 'Bomnal Cafe',
              addressKo: '제주특별자치도 제주시 애월읍 애월로1길 25',
              hours: '周六 09:00–21:30（最后点单 21:00）',
              budget: '人均 ₩8,000–12,000（≈ ¥40–60）',
              signature: '济州柑橘鲜奶茶（감귤밀크티）、汉拿峰气泡饮（한라봉에이드）、经典维也纳咖啡。',
              pitfall: '入口必须每人点一杯饮品才能进院拍照，不可空手进去逛；今天风大露天座冷，优先抢室内窗边位。',
              lat: 33.46246,
              lng: 126.30959
            },
            {
              tag: '现烤舒芙蕾 · 甜品控',
              nameZh: '部落舒芙蕾咖啡',
              nameKo: '트라이브 애월',
              nameEn: 'Tribe Aewol',
              addressKo: '제주특별자치도 제주시 애월읍 애월로 11',
              hours: '周六 09:00–21:00（最后点单 20:30）',
              budget: '人均 ₩14,000–20,000（≈ ¥70–100，两人拼一份更划算）',
              signature: '汉拿峰舒芙蕾松饼（한라봉 수플레）、山茶花/石爷爷舒芙蕾、汉拿峰雪葩气泡饮。',
              pitfall: '舒芙蕾现烤需等 15–20 分钟，赶 12:49 的 202 路建议 12:00 前下单；两人拼 1 份配热饮刚好不腻。',
              lat: 33.45931,
              lng: 126.31101
            },
            {
              tag: '高性价比 · 快捷外带',
              nameZh: '兰迪甜甜圈涯月店',
              nameKo: '랜디스도넛 제주애월점',
              nameEn: "Randy's Donuts Aewol",
              addressKo: '제주특별자치도 제주시 애월읍 애월로 27-1',
              hours: '周六 09:30–18:30（热门款售完即止）',
              budget: '人均 ₩6,000–10,000（≈ ¥30–50，甜甜圈 ₩2,500–4,500/个）',
              signature: '原味糖霜（Glazed）、黄油酥粒（Butter Crumb）、济州限定柑橘/花生甜甜圈。',
              pitfall: '一楼点单外带、二楼海景位较紧；不想花 ₩10,000 喝网红咖啡时，买 1–2 个热乎垫肚子最划算。',
              lat: 33.46331,
              lng: 126.31412
            }
          ],
          waypoints: [
            {
              tag: '顺风步道起点',
              nameZh: '汉谭海岸步道入口',
              nameKo: '한담해안산책로',
              nameEn: 'Handam Coastal Walk',
              addressKo: '제주특별자치도 제주시 애월읍 애월로1길 26-4',
              lat: 33.46264,
              lng: 126.31269,
              travelMode: 'walking',
              note: '下 202 路走下斜坡即达，由此向西南往郭支走全程顺风不吹脸'
            },
            {
              tag: '步道终点 & 202 站',
              nameZh: '郭支海水浴场（202 西行站）',
              nameKo: '곽지해수욕장',
              nameEn: 'Gwakji Beach & Bus 202 Stop',
              addressKo: '제주특별자치도 제주시 애월읍 곽지리',
              lat: 33.44843,
              lng: 126.30746,
              travelMode: 'walking',
              note: '12:45 前走到郭支站台，无缝坐 12:49（备选 13:09）的 202 路去挟才，零回头路'
            }
          ],
          guide: {
            placeTitle: '涯月汉潭海岸与偶来 15-B · 《漂海录》故乡',
            whatToSee: '黑色熔岩伸进浅绿的海，步道贴着水边，约 1.2 公里。',
            howToSee: '从 한담동 往 곽지 走，海一直在右手边。今天北偏东 7 级阵风，此方向 100% 顺风不吹脸。先走路，后喝咖啡。这是 15-B 的反方向，跟橙色标记走。',
            history: '这里是张汉喆的故乡。1770 年冬天他坐船赴考，遇风暴漂流，活着回来后写下《漂海录》。看完他的故事，再看这片海，就不只是咖啡馆的窗景了。'
          },
          notes: '12:45 前走到 곽지해수욕장 站台，无缝衔接 12:49（备选 13:09）的 202 路去挟才。',
          routeCoords: [
            [33.46264, 126.31269],
            [33.4625, 126.3105],
            [33.4578, 126.3072],
            [33.44843, 126.30746]
          ]
        },
        {
          id: 'd3-leg4',
          stepNum: 4,
          time: '12:49 – 15:20',
          title: '郭支坐 12:49 202 路（13:15 到）→ 13:22–14:25 挟才午餐 안녕협재씨（周六排队超 15 分钟果断换 협재칼국수）→ 14:25–15:20 挟才海滩 / 翰林公园双龙溶洞二选一（晴看海、雨进恒温溶洞）',
          mode: 'bus202',
          boarding: {
            zhName: '郭支海水浴场站（곽지해수욕장）',
            koName: '곽지해수욕장',
            walkHint: '12:49 上 202 路继续西行（备选 13:09），13:15 在 협재해수욕장 下车，步行 450m 到午餐店',
            lat: 33.44843,
            lng: 126.30746
          },
          transit: {
            lineBadge: '202 路 西线沿海公交',
            directionKo: '협재·고산 방면',
            directionZh: '往挟才 / 翰林 / 高山方向',
            interval: '约 15–20 分钟一班（12:49 / 13:09）'
          },
          alighting: {
            zhName: '挟才海水浴场站（협재해수욕장）',
            koName: '협재해수욕장',
            duration: '公交约 26 分钟（13:15 抵达）',
            fare: '1,150 KRW（刷 T-money）',
            tmoneyHint: '13:22–14:25 午餐（排队超 15 分钟果断换 협재칼국수）→ 14:25–15:20 挟才海滩 / 翰林公园双龙溶洞二选一（晴看海、雨进恒温溶洞）'
          },
          taxiPlanB: {
            duration: '约 15 分钟',
            costKrw: '~12,000 KRW',
            costCny: '≈ ¥60',
            note: '如果海风太冷或下雨想省等车时间，可直接打车去挟才'
          },
          taxiCard: {
            destKo: '안녕협재씨 제주점',
            addressKo: '제주특별자치도 제주시 한림읍 협재1길 30',
            destZh: '你好挟才先生（海鲜拌饭午餐）',
            noteKo: '기사님, 협재해수욕장 근처 안녕협재씨로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '撤离红线：推荐 15:24 坐 202 路离开挟才（余量 32 分钟稳赶 17:27 600 路）；最晚 15:39 那班（余量 17 分，15:54 来不及）；打车回酒店最晚 16:15 走。'
          },
          waypoints: [
            {
              tag: '午餐主打 · 步行 450m',
              nameZh: '你好挟才先生（海鲜拌饭）',
              nameKo: '안녕협재씨 제주점',
              nameEn: 'Annyeong Hyeopjae-ssi',
              addressKo: '제주특별자치도 제주시 한림읍 협재1길 30',
              lat: 33.39450,
              lng: 126.23920,
              travelMode: 'walking',
              note: '周六 09:00–16:30（最后点单 15:50）· 13:22–14:25 酱腌小虾/章鱼拌饭，周六排队超 15 分钟果断换 협재칼국수'
            },
            {
              tag: '午餐备选 · 排队超 15 分切',
              nameZh: '挟才刀削面（海鲜面/海螺粥）',
              nameKo: '협재칼국수',
              nameEn: 'Hyeopjae Kalguksu',
              addressKo: '제주특별자치도 제주시 한림읍 협재로 3',
              lat: 33.39400,
              lng: 126.23860,
              travelMode: 'walking',
              note: '周六 09:00–20:00（最后点单 19:30）· 热汤面吹完海风很暖身'
            },
            {
              tag: '晴天首选 · 看飞扬岛',
              nameZh: '挟才海水浴场',
              nameKo: '협재해수욕장',
              nameEn: 'Hyeopjae Beach',
              addressKo: '제주특별자치도 제주시 한림읍 협재리 2497-1',
              lat: 33.39423,
              lng: 126.24082,
              travelMode: 'walking',
              note: '14:25–15:20 晴看海：贝壳白沙 + 黑色玄武岩礁石，正对飞扬岛，向金陵方向走几分钟人更少'
            },
            {
              tag: '雨天首选 · 步行 5 分钟',
              nameZh: '翰林公园 / 挟才窟·双龙窟（恒温溶洞）',
              nameKo: '한림공원',
              nameEn: 'Hallim Park (Hyeopjaegul & Ssangyonggul)',
              addressKo: '제주특별자치도 제주시 한림읍 한림로 300',
              lat: 33.38929,
              lng: 126.24029,
              travelMode: 'walking',
              note: '14:25–15:20 雨进恒温溶洞：冬季 09:00–16:30 停票 · 成人 ₩15,000（≈ ¥75）· 洞内恒温避风雨'
            }
          ],
          dining: [
            {
              mealTag: 'D3 午餐 · 海鲜拌饭（13:22–14:25）',
              nameZh: '안녕협재씨 제주점（主打）',
              nameKo: '안녕협재씨 제주점',
              addressKo: '제주시 한림읍 협재1길 30',
              hours: '周六 09:00–16:30（最后点单 15:50）',
              orderKo: '딱새우장비빔밥 하나, 돌문어장비빔밥 하나 주세요.',
              orderZh: '酱腌小虾、章鱼拌饭各一。约 ₩35,000',
              howToEat: '酱已有咸味，先尝再拌。酱虾一般是生腌，肠胃弱就两份都点章鱼。周六若排队超 15 分钟果断换 협재칼국수。'
            },
            {
              mealTag: 'D3 午餐备选（排队超 15 分果断切）',
              nameZh: '협재칼국수 海鲜刀削面',
              nameKo: '협재칼국수',
              addressKo: '제주시 한림읍 협재로 3',
              hours: '周六 09:00–20:00（最后点单 19:30）',
              orderKo: '해물칼국수 하나, 보말죽 하나 주세요.',
              orderZh: '海鲜刀削面、海螺粥各一。约 ₩33,000',
              howToEat: '海螺粥先吃，凉了会变稠。若不吃海鲜则改去 협재온다정（黑猪清汤 ₩11,000，午休 15:00–17:00）。'
            }
          ],
          guide: {
            placeTitle: '挟才海滩与飞扬岛 · 贝壳白沙与 1002 年之谜',
            whatToSee: '白沙是磨碎的贝壳，下面压着黑色玄武岩。浅水透出白底，所以阴天也发绿。若下午下雨，直接进步行 5 分钟外的翰林公园恒温双龙溶洞避雨。',
            howToSee: '站到黑礁石旁，让礁石压住画面下沿，飞扬岛放在正中。再往 금능（金陵）方向走几分钟，人更少。',
            history: '古籍《高丽史》记载 1002 年海中有山喷发，后人认为就是飞扬岛；但岩石氩氩测年约 2.7 万年，学界仍在争论。冬天西北风会把沙吹走，所以沙滩年年不同。'
          },
          notes: '当天午餐吃海鲜拌饭或刀削面，避免与晚上烤黑猪肉撞味；14:25–15:20 按天况二选一（晴看海、雨进恒温溶洞）。',
          routeCoords: [
            [33.44843, 126.30746],
            [33.4320, 126.2800],
            [33.4120, 126.2600],
            [33.39423, 126.24082]
          ]
        },
        {
          id: 'd3-leg5',
          stepNum: 5,
          time: '15:24 – 16:55',
          title: '挟才坐约 15:24 202 路回五日市场（16:29 到）→ 打车回 Hotel Elin 取行李 → 16:55 到 제주 썬호텔[북] 站台（最晚坐约 15:39；打车最晚 16:15 走）',
          mode: 'bus202',
          boarding: {
            zhName: '挟才海水浴场站东侧（협재해수욕장[동] · 往济州市）',
            koName: '협재해수욕장[동]',
            walkHint: '过马路到东侧站台（협재해수욕장[동]）坐约 15:24 的 202 路（最晚 15:39，15:54 来不及），16:29 到 오일시장 后打车回 Hotel Elin 取行李，16:55 到 제주 썬호텔[북] 站台',
            lat: 33.39421,
            lng: 126.24098
          },
          transit: {
            lineBadge: '202 路返程 + 五日市场打车取行李',
            directionKo: '제주시 / 오일시장 방면',
            directionZh: '往济州市方向（切勿坐成去西归浦方向！）',
            interval: '推荐 15:24（余量 32 分）/ 最晚 15:39（余量 17 分）'
          },
          alighting: {
            zhName: 'Hotel Elin 取行李 → 제주 썬호텔[북] 站台',
            koName: '제주 썬호텔[북]',
            duration: '202 路约 65 分钟 + 打车取行李步行到站约 26 分钟',
            fare: '1,150 KRW + 打车 ~6,000 KRW',
            tmoneyHint: '16:29 抵五日市场 → 打车回 Hotel Elin 取行李 → 16:55 抵 제주 썬호텔[북] 站台（余量 32 分钟稳赶 17:27 600 路）'
          },
          taxiPlanB: {
            duration: '直达打车约 35 分钟',
            costKrw: '~30,000 KRW',
            costCny: '≈ ¥150',
            note: '若错过 15:39 或雨势变大，最晚 16:15 从挟才直接打车回 Hotel Elin 取行李'
          },
          taxiCard: {
            destKo: '엘린호텔 (연동)',
            addressKo: '제주특별자치도 제주시 은남1길 4',
            destZh: 'Hotel Elin（取寄存大行李）',
            noteKo: '기사님, 제주시 연동 엘린호텔로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '撤离红线：推荐 15:24 坐 202 路（余量 32 分）；最晚 15:39（余量 17 分，15:54 来不及）；打车回酒店最晚 16:15 走！17:15 前必须推行李站到 제주 썬호텔[북] 站台等 17:27 600 路。'
          },
          notes: '600 路白天 50 分钟一班，16:55 到站后休整上洗手间、留足余量最稳妥。',
          routeCoords: [
            [33.39421, 126.24098],
            [33.4280, 126.2780],
            [33.46264, 126.31269],
            [33.4835, 126.3950],
            [33.49367, 126.47846],
            [33.48932, 126.49544],
            [33.48990, 126.49373]
          ]
        },
        {
          id: 'd3-leg6',
          stepNum: 6,
          time: '17:27 – 19:05',
          title: '17:27 坐 600 路南下 → 18:56 抵 샛기정공원 → 步行 8 分钟 19:05 入住 Hotel Yeon（备选约 18:17 600 路[2024版时刻表以 Naver 实时为准] 或 Kakao T 直达约 ₩42,000–50,000）',
          mode: 'bus600',
          boarding: {
            zhName: '济州太阳酒店站北侧（제주 썬호텔[북]，距 Hotel Elin 约 170m）',
            koName: '제주 썬호텔[북]',
            walkHint: '17:15 前到北侧站台（제주 썬호텔[북] · 往西归浦方向），坐 17:27 600 路（备选约 18:17 600 路[2024版时刻表以 Naver 实时为准]，或 Kakao T 直达约 ₩42,000–50,000）',
            lat: 33.48990,
            lng: 126.49373
          },
          transit: {
            lineBadge: '600 路 机场豪华大巴（白天 50 分一班）',
            directionKo: '서귀포칼호텔 방면',
            directionZh: '往中文 / 西归浦 KAL 酒店方向（大行李放车底行李舱）',
            interval: '约 50 分钟一班（17:27 / 备选约 18:17 以 Naver 实时为准）'
          },
          alighting: {
            zhName: '샛기정공원 站 → 推行李步行 8 分钟入住 Hotel Yeon',
            koName: '샛기정공원',
            duration: '车程约 89 分钟（18:56 抵站）+ 步行 8 分钟（19:05 入住）',
            fare: '4,500–5,500 KRW/人（刷 T-money）',
            tmoneyHint: '上车报站名“샛기정공원”刷卡；下车直线 480m 带行李步行约 8 分钟于 19:05 到 Hotel Yeon 办入住'
          },
          taxiPlanB: {
            duration: '约 55 分钟',
            costKrw: '~42,000–50,000 KRW',
            costCny: '≈ ¥210–250',
            note: '错过 17:27 可查 Naver 约 18:17 班次，或直接 Kakao T 打车直达 Hotel Yeon（前台开到 22:00）'
          },
          taxiCard: {
            destKo: '호텔연 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
            destZh: 'Hotel Yeon（西归浦大本营）',
            noteKo: '기사님, 서귀포 솔동산로 호텔연으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '注意：Hotel Yeon 前台营业时间为 09:00–22:00；18:56 下 600 路后带行李步行约 8 分钟（备伞），19:05 办入住放下行李再去吃晚餐。'
          },
          notes: '19:05 抵 Hotel Yeon 办完入住放下大件行李，轻装出门吃西归浦烤黑猪肉。',
          routeCoords: [
            [33.48990, 126.49373],
            [33.4550, 126.4450],
            [33.3920, 126.3820],
            [33.3150, 126.3520],
            [33.2520, 126.4120],
            [33.2455, 126.4950],
            [33.24611, 126.55965],
            [33.24394, 126.56212]
          ]
        },
        {
          id: 'd3-leg7',
          stepNum: 7,
          time: '19:20 – 21:00',
          title: '西归浦晚餐 뽈살집 제주본점 黑猪肉烤肉（周六 15:00–24:00）',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon 出发 → 步行约 10 分钟（或起步价打车）',
            koName: '호텔연',
            walkHint: '19:20 从 Hotel Yeon 轻装步行约 10 分钟至 뽈살집 제주본점；若雨大可直接起步价打车 3 分钟',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '步行 10 分钟 / 雨天起步价打车',
            directionKo: '뽈살집 제주본점 (서귀포시 중정로91번길 41)',
            directionZh: '往偶来市场旁 뽈살집 제주본점 烤黑猪肉',
            interval: '周六 15:00–24:00 营业，不赶时间'
          },
          alighting: {
            zhName: '뽈살집 제주본점（西归浦烤黑猪肉）',
            koName: '뽈살집 제주본점',
            duration: '晚餐约 1.5 小时（19:20–21:00）',
            fare: '步行免费（打车约 4,300 KRW）',
            tmoneyHint: '备选更近的 먹고정（厚切黑猪肉，每天 12:00–24:00）'
          },
          taxiPlanB: {
            duration: '约 3 分钟',
            costKrw: '~4,300 KRW',
            costCny: '≈ ¥22',
            note: '雨大或走累了直接打起步价出租车过去'
          },
          taxiCard: {
            destKo: '뽈살집 제주본점',
            addressKo: '제주특별자치도 서귀포시 중정로91번길 41',
            destZh: '뽈살집 济州总店（西归浦烤黑猪肉）',
            noteKo: '기사님, 서귀포 뽈살집 제주본점으로 가주세요.'
          },
          gateAlert: null,
          waypoints: [
            {
              tag: '晚餐主打 · 烤黑猪肉',
              nameZh: '뽈살집 济州总店（烤黑猪肉）',
              nameKo: '뽈살집 제주본점',
              nameEn: 'Ppolsaljip Jeju Main',
              addressKo: '제주특별자치도 서귀포시 중정로91번길 41',
              lat: 33.24930,
              lng: 126.56460,
              travelMode: 'walking',
              note: '周六 15:00–24:00 · 猪肉拼盘中份 + 鳀鱼酱 + 萝卜叶苹果水冷面'
            },
            {
              tag: '晚餐备选 · 更近',
              nameZh: '먹고정 厚切黑猪肉',
              nameKo: '먹고정',
              nameEn: 'Meokgojeong',
              addressKo: '제주특별자치도 서귀포시 명동로 5-1',
              lat: 33.24760,
              lng: 126.56350,
              travelMode: 'walking',
              note: '每天 12:00–24:00 · 距酒店更近，厚切黑猪肉 500g'
            }
          ],
          dining: [
            {
              mealTag: 'D3 晚餐 · 烤黑猪肉（19:20–21:00）',
              nameZh: '뽈살집 제주본점（主打）',
              nameKo: '뽈살집 제주본점',
              addressKo: '서귀포시 중정로91번길 41',
              hours: '周六 15:00–24:00',
              orderKo: '모듬스페셜 중자 하나 주세요. 멜젓도 주세요.',
              orderZh: '猪肉拼盘中份，加鳀鱼酱。约 ₩49,000',
              howToEat: '第一块只蘸盐，第二块蘸热的 멜젓（鳀鱼酱）。肉吃完再点 열무사과물냉면（萝卜叶苹果水冷面 ₩6,000）。雨大就打车过去。'
            },
            {
              mealTag: 'D3 晚餐备选 · 更近',
              nameZh: '먹고정 厚切黑猪肉',
              nameKo: '먹고정',
              addressKo: '서귀포시 명동로 5-1',
              hours: '每天 12:00–24:00',
              orderKo: '흑돼지근고기 500그램 주세요.',
              orderZh: '厚切黑猪肉 500 克。约 ₩60,000',
              howToEat: '让店员剪肉翻面，别急着自己动。'
            }
          ],
          notes: '周六营业至 24:00，办完入住从容吃烤黑猪肉，完美结束西线转场日。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.24680, 126.56340],
            [33.24930, 126.56460]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 4 · 周日 12/20 · 汉拿山雪山徒步（10:00 1100-1）+ 顺路山房山碳酸温泉
       ====================================================================== */
    {
      id: 'day4',
      dayNum: 4,
      date: '2026-12-20',
      weekday: '周日',
      shortDate: '12/20',
      title: '汉拿山雪山徒步（10:00 1100-1：御里牧上 → 威势岳 → 灵室下）+ 顺路直达山房山碳酸温泉',
      baseHotelId: 'yeon',
      weather: {
        temp: '山顶 -7~-4°C（风寒 -13°C）',
        condition: '山地薄雪 1–3cm · 下午 14:00 散云',
        rain: '薄雪 1–3cm（06–09 点）',
        wind: '阵风 50–72 km/h',
        sunset: '17:26',
        level: 'warn'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '行前必查 & 精确起床刻度：推荐 08:30 起（从容吃早饭、09:20 出门）；纯步行/公交最晚 08:45 起；绝对极限 09:05 起（09:35 打车 4 分钟冲去 서귀포등기소）。起床先查 https://jeju.go.kr/hallasan/info/info/realtime.htm 确认 어리목 / 영실 均为「정상운영」（灵室支所 064-747-9950 / 御里牧 064-713-9950）；必带冰爪、暖宝宝、手套、护耳帽、保温杯热水、路餐（山上无小卖部）、垃圾袋，并出门顺手带一套干净内衣袜子（山房山碳酸温泉室内裸汤免泳衣，露天池泳衣/帽可现场租）。'
        },
        {
          level: 'warn',
          text: '始发站抢座（免爬坡公交接驳）+ 下山直达温泉双保险：09:20 出门步行 18–20 分钟，或往北走 7–8 分钟到 중앙로터리（中央环岛）/ 동문로터리（东门环岛）坐 635 / 645 / 231 / 232 路（2–3 站约 5 分钟）直达始发站 서귀포등기소（刷 T-money 40 分钟内换乘 10:00 的 1100-1 雪花巴士免费；等车久则直接步行剩 10 分钟；中文站常挤不上）。下山 16:05 到 영실지소 坐 16:16 240 路 → 16:41 中文换 17:09 202 路（停 탄산온천 班次，即「사계(산방산 경유)」标 X，不经山房山！）→ ~17:40 直达温泉；错过 16:16 还有 17:09 末班 1100-1（17:34 中文 / 17:59 直达西归浦）！'
        },
        {
          level: 'info',
          text: '保底轻松版（10:15 起床）：若大创城市 5 齿冰爪遇厚冰不稳/风太大/想睡懒觉，直接坐 11:39 的 1100-1 雪花巴士 去御乘生岳（어승생악，单程 1.3km/30 分登顶，16:00 截门）+ 1100 高地，14:50 从御里牧坐 1100-1 回西归浦（15:59 到）。'
        }
      ],
      legs: [
        {
          id: 'd4-leg1',
          stepNum: 1,
          time: '09:20 – 11:05',
          title: 'Hotel Yeon 步行/免爬坡接驳至始发站 서귀포등기소 → 10:00 坐 1100-1 雪花巴士 → 11:05 抵御里牧',
          mode: 'bus240',
          boarding: {
            zhName: '西归浦登记所站（서귀포등기소 · 1100-1 始发站）',
            koName: '서귀포등기소',
            walkHint: '精确起床：推荐 08:30 起（09:20 出门）；纯步行/公交最晚 08:45 起；绝对极限 09:05 起（09:35 打车 4 分钟冲去）。免爬坡接驳：从 Hotel Yeon 往北走 7–8 分钟到 중앙로터리（中央环岛）或 동문로터리（东门环岛）坐 635 / 645 / 231 / 232 路（2–3 站约 5 分钟）直达 서귀포등기소，刷 T-money 40 分钟内换乘 1100-1 免费！（等车久则直接步行剩 10 分钟；全程步行约 18–20 分上坡 1.05km）',
            lat: 33.25313,
            lng: 126.55979
          },
          transit: {
            lineBadge: '635/645/231/232 免费换乘 → 1100-1 雪花巴士（10:00 始发）',
            directionKo: '영실지소 · 1100고지 · 어리목 방면',
            directionZh: '北上周末班次：08:40 / 10:00 / 11:39（10:00 发 → 10:25 中文 → 10:46 영실지소 → 10:55 1100고지 → 11:05 어리목）',
            interval: '保底轻松版坐 11:39（12:44 到御里牧，改走御乘生岳）'
          },
          alighting: {
            zhName: '御里牧公交站（어리목）',
            koName: '어리목',
            duration: '步行/接驳 15–20 分 + 车程 65 分（11:05 抵达）',
            fare: '1,150 KRW（刷 T-money，40 分钟内换乘免费）',
            tmoneyHint: '坐 635/645/231/232 下车务必刷 T-money，40 分钟内换乘 1100-1 免费；到 어리목 后步行 10 分钟至御里牧探访中心穿冰爪入山'
          },
          taxiPlanB: {
            duration: '约 4 分钟到始发站（或 45 分钟直达御里牧）',
            costKrw: '起步价 ~4,300 KRW 到始发站 / ~32,000 KRW 直达御里牧',
            costCny: '≈ ¥22 / ¥160',
            note: '绝对极限 09:05 起床时，09:35 打车 4 分钟冲去 서귀포등기소 抢座最稳；若错过 10:00 可直接坐 11:39 走保底御乘生岳'
          },
          taxiCard: {
            destKo: '한라산 어리목탐방안내소',
            addressKo: '제주특별자치도 제주시 1100로 2070-61',
            destZh: '汉拿山御里牧探访中心',
            noteKo: '기사님, 한라산 어리목탐방안내소로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '精确起床刻度：推荐 08:30（09:20 出门）/ 纯步行或公交最晚 08:45 / 极限 09:05（09:35 打车 4 分钟冲去）。务必 09:40 前到始发站 서귀포등기소 排队！10:00 班次 11:05 到 어리목，约 11:25 入山，距 12:00 截门有 35 分钟余量。'
          },
          waypoints: [
            {
              tag: '免爬坡接驳站（步行 7–8 分）',
              nameZh: '西归浦中央环岛站（중앙로터리）',
              nameKo: '중앙로터리',
              nameEn: 'Seogwipo Jungang Rotary',
              addressKo: '제주특별자치도 서귀포시 중앙로 중앙로터리',
              lat: 33.2517,
              lng: 126.5598,
              travelMode: 'walking',
              note: 'Hotel Yeon 往北走 7–8 分钟至此（或 동문로터리），坐 635 / 645 / 231 / 232 路 2–3 站（约 5 分钟）直达 서귀포등기소，刷 T-money 40 分钟内换乘 1100-1 免费；等车久则直接步行剩 10 分钟'
            },
            {
              tag: '1100-1 始发站（接驳 5 分 / 步行 18–20 分）',
              nameZh: '西归浦登记所站（서귀포등기소）',
              nameKo: '서귀포등기소',
              nameEn: 'Seogwipo Registry Office Bus Stop',
              addressKo: '제주특별자치도 서귀포시 일주동로 8690 인근 (서귀포등기소 정류장)',
              lat: 33.25313,
              lng: 126.55979,
              travelMode: 'walking',
              note: '09:40 前到此始发站抢座（极限 09:05 起则 09:35 打车 4 分钟冲来），坐 10:00 的 1100-1 雪花巴士'
            },
            {
              tag: '途经高地（10:55 过站）',
              nameZh: '1100 高地休息站（1100고지）',
              nameKo: '1100고지휴게소',
              nameEn: '1100 Altitude Wetland',
              addressKo: '제주특별자치도 서귀포시 1100로 1555',
              lat: 33.3575,
              lng: 126.4628,
              travelMode: 'transit',
              note: '走保底轻松版（11:39 车）时可顺路打卡 1100 高地湿地'
            },
            {
              tag: '下车站（11:05 抵）',
              nameZh: '御里牧公交站（어리목）',
              nameKo: '어리목',
              nameEn: 'Eorimok Bus Stop',
              addressKo: '제주특별자치도 제주시 1100로 2070-61',
              lat: 33.39223,
              lng: 126.49457,
              travelMode: 'transit',
              note: '11:05 下车，步行 10 分钟到御里牧探访中心入口'
            }
          ],
          notes: '1100-1 雪花巴士适用 2026-12-19 ~ 2027-01-03 周末运行；周一无车。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.25313, 126.55979],
            [33.2522, 126.4235],
            [33.3404, 126.4808],
            [33.3575, 126.4628],
            [33.39223, 126.49457]
          ]
        },
        {
          id: 'd4-leg2',
          stepNum: 2,
          time: '11:15 – 14:05',
          title: '御里牧入山（11:25）→ 爬升 4.7km 至威势岳避难所（1,700m，13:45 抵 + 路餐 20 分）',
          mode: 'walk',
          boarding: {
            zhName: '御里牧探访中心（어리목탐방안내소 · 970m）',
            koName: '어리목탐방안내소',
            walkHint: '11:05 下车步行 10 分进山（约 11:25 入山，距 12:00 截门余量 35 分）；入口处检查冰爪、暖宝宝、手套与护耳帽',
            lat: 33.39223,
            lng: 126.49457
          },
          transit: {
            lineBadge: '徒步上山 4.7km（约 2 小时 20 分）',
            directionKo: '어리목 → 사제비동산 → 만세동산 → 윗세오름대피소 (1,700m)',
            directionZh: '缓坡爬升至威势岳避难所（约 13:45 抵达，吃路餐喝热水休息 20 分）',
            interval: '山上无小卖部，自带热水路餐并带走全部垃圾'
          },
          alighting: {
            zhName: '威势岳避难所（윗세오름대피소 · 1,700m）',
            koName: '윗세오름대피소',
            duration: '上山约 2 小时 20 分 + 路餐休息 20 分',
            fare: '免费入山',
            tmoneyHint: '山顶约 -7~-4°C（风寒 -13°C）、阵风 50–72 km/h，手机注意保暖防掉电'
          },
          taxiPlanB: {
            duration: '保底轻松版：御乘生岳单程 1.3km / 30 分',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '若大创城市 5 齿冰爪遇厚冰打滑或风太大，直接改走入口旁的御乘生岳（어승생악，16:00 截门），14:50 坐 1100-1 回西归浦'
          },
          taxiCard: {
            destKo: '한라산 어리목탐방안내소',
            addressKo: '제주특별자치도 제주시 1100로 2070-61',
            destZh: '汉拿山御里牧探访中心',
            noteKo: '기사님, 한라산 어리목탐방안내소로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '硬红线：① 12:00 前必须入山；② 13:00 还没到万岁东山（만세동산）就原路折返；③ 15:00 威势岳强制下撤！'
          },
          waypoints: [
            {
              tag: '登山起点（11:25 入山）',
              nameZh: '御里牧探访中心（어리목탐방안내소）',
              nameKo: '어리목탐방안내소',
              nameEn: 'Eorimok Visitor Center',
              addressKo: '제주특별자치도 제주시 1100로 2070-61',
              lat: 33.39223,
              lng: 126.49457,
              travelMode: 'walking',
              note: '冬季 12:00 入山截止；出发前在洗手间整装、穿好冰爪'
            },
            {
              tag: '保底轻松版（单程 1.3km / 30 分）',
              nameZh: '御乘生岳入口（어승생악）',
              nameKo: '어승생악',
              nameEn: 'Eoseungsaengak Trail',
              addressKo: '제주특별자치도 제주시 해안동 산 220-12 (어리목 탐방안내소 옆)',
              lat: 33.3980,
              lng: 126.4872,
              travelMode: 'walking',
              note: '保底首选：单程 1.3km 约 30 分钟登顶，冬季 16:00 截门。坐 11:39 车来此 + 1100 高地，14:50 从御里牧坐 1100-1 回西归浦（15:59 到）'
            },
            {
              tag: '上山终点（1,700m · 13:45 抵）',
              nameZh: '威势岳避难所（윗세오름대피소）',
              nameKo: '윗세오름대피소',
              nameEn: 'Witseoreum Shelter',
              addressKo: '제주특별자치도 제주시 애월읍 광령리 산 183-6',
              lat: 33.3622,
              lng: 126.5181,
              travelMode: 'walking',
              note: '13:45 抵此吃路餐喝热水休息 20 分；15:00 强制下撤，无小卖部'
            }
          ],
          guide: {
            placeTitle: '汉拿山 C 线（御里牧上 → 威势岳 → 灵室下）· 11.8km 高山雪原穿越',
            whatToSee: '穿过森林线后在万岁东山视野骤开，可望见白鹿潭南壁与高原雪原；下午 14:00 后云层散开概率更大。',
            howToSee: '11:25 入山后保持匀速，13:00 到不了 만세동산 就果断原路折返；威势岳吃路餐别停留超过 20 分钟，趁下午散云走灵室奇岩下山。',
            history: '御里牧与灵室是不登白鹿潭顶也能直抵 1,700m 高山草原的经典路线，无需预约即可入山，冬季全看实时步道状态与冰爪防滑。'
          },
          notes: '薄新雪盖旧冰时最滑，全程宁慢勿急；垃圾全部随身带下山。',
          routeCoords: [
            [33.39223, 126.49457],
            [33.3740, 126.5060],
            [33.3622, 126.5181]
          ]
        },
        {
          id: 'd4-leg3',
          stepNum: 3,
          time: '14:05 – 16:05',
          title: '灵室奇岩/屏风岩（3.7km）下山 → 15:30 灵室休息区 → 2.4km 下坡公路 → 16:05 抵 영실지소',
          mode: 'walk',
          boarding: {
            zhName: '威势岳避难所（윗세오름대피소 · 14:05 出发）',
            koName: '윗세오름대피소',
            walkHint: '趁下午 14:00 散云走灵室步道（영실코스，3.7km）下山，饱览屏风岩与五百将军奇岩',
            lat: 33.3622,
            lng: 126.5181
          },
          transit: {
            lineBadge: '徒步下山 3.7km + 下坡公路 2.4km',
            directionKo: '윗세오름 → 병풍바위 → 영실휴게소 → 영실지소',
            directionZh: '14:05 出发 → 约 15:30 抵灵室休息区（영실휴게소）→ 步行 2.4km 下坡公路（约 35 分）→ 约 16:05 抵山脚 영실지소',
            interval: '若 2.4km 公路开放且有出租车可省力（₩4,500–10,000，不保证有车）'
          },
          alighting: {
            zhName: '灵室支所公交站（영실지소 · 1,000m）',
            koName: '영실지소',
            duration: '步道约 85 分 + 公路下坡约 35 分（16:05 到站）',
            fare: '免费',
            tmoneyHint: '到站后直奔南行站台等 16:16 的 240 路（错过还有 17:09 末班 1100-1）'
          },
          taxiPlanB: {
            duration: '灵室休息区 → 灵室支所车程 5 分钟',
            costKrw: '4,500–10,000 KRW',
            costCny: '≈ ¥25–50',
            note: '仅在 2.4km 公路未封且门口偶遇出租车时可搭；结冰封路时徒步下坡约 35 分钟'
          },
          taxiCard: {
            destKo: '영실지소 버스정류장 (1100로)',
            addressKo: '제주특별자치도 서귀포시 영실로 245',
            destZh: '灵室支所公交站（1100 公路）',
            noteKo: '기사님, 1100로 영실지소 버스정류장으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '⚠️ 灵室陡阶结冰最滑，务必穿好冰爪扶稳护栏慢行！15:30 到灵室休息区后继续走 2.4km 下坡公路，16:05 到 영실지소 接 16:16 240 路。'
          },
          waypoints: [
            {
              tag: '步道下山终点（15:30 抵 · 1,280m）',
              nameZh: '灵室休息区（영실휴게소）',
              nameKo: '영실휴게소',
              nameEn: 'Yeongsil Rest Area',
              addressKo: '제주특별자치도 서귀포시 영실로 495',
              lat: 33.3485,
              lng: 126.4963,
              travelMode: 'walking',
              note: '下完 3.7km 灵室奇岩步道抵此，有洗手间与小店，随后走 2.4km 下坡公路至公交站'
            },
            {
              tag: '山脚公交站（16:05 抵 · 1,000m）',
              nameZh: '灵室支所站（영실지소）',
              nameKo: '영실지소',
              nameEn: 'Yeongsil Ticket Office Bus Stop',
              addressKo: '제주특별자치도 서귀포시 영실로 245',
              lat: 33.3404,
              lng: 126.4808,
              travelMode: 'walking',
              note: '16:16 坐 240 路（冬季南下末班），错过等 17:09 末班 1100-1 直达西归浦'
            }
          ],
          notes: '走 C 线（御里牧上、灵室下）把 2.4km 公路变成下坡省力很多，唯独灵室陡阶下行务必防滑。',
          routeCoords: [
            [33.3622, 126.5181],
            [33.3545, 126.5065],
            [33.3485, 126.4963],
            [33.3404, 126.4808]
          ]
        },
        {
          id: 'd4-leg4',
          stepNum: 4,
          time: '16:16 – 17:40',
          title: '영실지소 16:16 240 路（冬季末班）→ 16:41 中文换 17:09 202 路（停 탄산온천 班次）→ 17:40 直达山房山碳酸温泉',
          mode: 'bus240',
          boarding: {
            zhName: '灵室支所站（영실지소 · 南行往中文/温泉）',
            koName: '영실지소',
            walkHint: '16:05 到站脱下冰爪收进袋子，上车刷 T-money 坐 16:16 的 240 路（冬季南下末班）→ 16:41 抵 중문사거리（中文十字路口）',
            lat: 33.3404,
            lng: 126.4808
          },
          transit: {
            lineBadge: '240 路（16:16）→ 202 路停 탄산온천 班次（17:09） / 备选 1100-1（17:09）',
            directionKo: '영실지소(240) → 중문사거리 → 탄산온천(202번 · 산방산 미경유)',
            directionZh: '16:16 240 路 → 16:41 抵 중문사거리 换 17:09 的 202 路（注意：选时刻表「사계(산방산 경유)」标 X、停 탄산온천 的班次，经山房山的车反而停不到温泉！）→ ~17:40 抵 탄산온천；双保险备选：错过 16:16 240 路则坐 17:09 末班 1100-1（17:34 到中文 / 17:59 直达西归浦 서귀포등기소，届时视体力决定是否去温泉或直接回酒店吃 안거리밖거리）',
            interval: '中文换乘缓冲 28 分钟（16:41→17:09），刷 T-money 40 分钟内换乘免费'
          },
          alighting: {
            zhName: '山房山碳酸温泉站（산방산탄산온천）',
            koName: '산방산탄산온천',
            duration: '240 路 25 分 + 中文等车 28 分 + 202 路约 31 分（~17:40 抵）',
            fare: '1,150 KRW（刷 T-money 40 分钟内换乘免费）',
            tmoneyHint: '下 240 路务必刷卡！在 중문사거리 西行站台核对停「탄산온천」（不经 산방산）的 202 路再上车'
          },
          taxiPlanB: {
            duration: '영실지소 打车直达温泉约 35 分（或中文打车约 20 分）',
            costKrw: '~26,000 KRW（영실지소 直达）/ ~16,000 KRW（中文出发）',
            costCny: '≈ ¥130 / ¥80',
            note: '双保险备选：若错过 16:16 240 路，直接坐 17:09 末班 1100-1 雪花巴士（17:34 到中文 / 17:59 直达西归浦 서귀포등기소），届时视体力决定是否去温泉或直接回酒店吃 안거리밖거리'
          },
          taxiCard: {
            destKo: '제주산방산탄산온천',
            addressKo: '제주특별자치도 서귀포시 안덕면 사계북로41번길 192',
            destZh: '济州山房山碳酸温泉',
            noteKo: '기사님, 제주산방산탄산온천으로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '⚠️ 换乘关键：16:41 到 중문사거리 后，到西行站台坐 17:09 的 202 路务必选停「탄산온천」（即时刻表「사계(산방산 경유)」标 X 的班次，经山房山的车反而停不到温泉！）。若错过 16:16 240 路，坐 17:09 末班 1100-1（17:34 到中文 / 17:59 直达西归浦 서귀포등기소），视体力决定是否去温泉或直接回酒店吃 안거리밖거리（20:00 截单）。'
          },
          waypoints: [
            {
              tag: '下山上车站（16:16 240 / 17:09 1100-1）',
              nameZh: '灵室支所公交站（영실지소）',
              nameKo: '영실지소',
              nameEn: 'Yeongsil Ticket Office Bus Stop',
              addressKo: '제주특별자치도 서귀포시 영실로 245',
              lat: 33.3404,
              lng: 126.4808,
              travelMode: 'transit',
              note: '16:16 坐冬季南下末班 240 路；错过则原地坐 17:09 末班 1100-1（17:34 到中文 / 17:59 直达西归浦）'
            },
            {
              tag: '中文换乘站（16:41 抵 → 换 17:09 202 西行）',
              nameZh: '中文十字路口（중문사거리 · 202 路西行往温泉）',
              nameKo: '중문사거리',
              nameEn: 'Jungmun Intersection Bus Stop (Westbound 202)',
              addressKo: '제주특별자치도 서귀포시 중문동 중문사거리',
              lat: 33.2522,
              lng: 126.4235,
              travelMode: 'transit',
              note: '16:41 下 240 路刷卡，转西行站台坐 17:09 的 202 路（注意选停「탄산온천」、不经 산방산 的班次），40 分钟内换乘免费'
            },
            {
              tag: '温泉下车站（~17:40 抵）',
              nameZh: '山房山碳酸温泉（제주산방산탄산온천）',
              nameKo: '제주산방산탄산온천',
              nameEn: 'Sanbangsan Carbonate Hot Springs',
              addressKo: '제주특별자치도 서귀포시 안덕면 사계북로41번길 192',
              lat: 33.24891,
              lng: 126.29874,
              travelMode: 'transit',
              note: '约 17:40 抵达温泉门口站，进馆直接泡汤回血（室内裸汤开到 23:00 免泳衣，露天池开到 22:00 需泳衣+帽可现场租）'
            }
          ],
          notes: '保底轻松版（御乘生岳）回程时间：14:50 从 어리목 坐 1100-1，15:59 直达 서귀포등기소。',
          routeCoords: [
            [33.3404, 126.4808],
            [33.2522, 126.4235],
            [33.2490, 126.3600],
            [33.24891, 126.29874]
          ]
        },
        {
          id: 'd4-leg5',
          stepNum: 5,
          time: '17:45 – 20:30',
          title: '山房山碳酸温泉泡汤回血（17:45–19:15）→ 202 路东行回西归浦（20:16 到）& 晚间晚餐',
          mode: 'bus202',
          boarding: {
            zhName: '山房山碳酸温泉（제주산방산탄산온천 · 17:45–19:15 泡汤）',
            koName: '제주산방산탄산온천',
            walkHint: '17:45–19:15 泡碳酸温泉彻底回血（室内裸汤开到 23:00 免泳衣，露天池开到 22:00 需泳衣+帽可现场租，换上自带的干净内衣袜子）；约 19:20–19:30 到温泉门口站台（탄산온천）坐 202 路东行直达 서귀포등기소（到站参考 17:59 / 18:39 / 19:19 / 19:59 / 20:39）',
            lat: 33.24891,
            lng: 126.29874
          },
          transit: {
            lineBadge: '泡汤 1.5h → 202 路东行直达 서귀포등기소',
            directionKo: '탄산온천 → 서귀포등기소 방면 (202번 동행)',
            directionZh: '约 19:20–19:30 在温泉门口站（탄산온천）坐 202 路东行直达西归浦（到站参考 19:59 / 20:39）→ 步行/换公交回 Hotel Yeon（约 20:30）',
            interval: '出馆前用 Naver Map 核对 202 东行实时到站时间'
          },
          alighting: {
            zhName: '西归浦登记所站（서귀포등기소 · 20:16 抵）→ Hotel Yeon（约 20:30）',
            koName: '서귀포등기소',
            duration: '泡汤约 90 分 + 202 路约 45 分（20:16 到）+ 回酒店 15 分',
            fare: '温泉按现场价 + 公交 1,150 KRW（刷 T-money）',
            tmoneyHint: '泡完吹干头发保暖！20:30 回城推荐吃 기억나는집（开到 22:00）或 우정회센타（开到 22:00+）'
          },
          taxiPlanB: {
            duration: '温泉打车回 Hotel Yeon 约 35 分钟',
            costKrw: '~28,000 KRW',
            costCny: '≈ ¥140',
            note: '若刚好错过 19:20–19:30 的 202 路不想夜风久等，直接 Kakao T 打车回西归浦'
          },
          taxiCard: {
            destKo: '호텔연 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
            destZh: 'Hotel Yeon（西归浦旧城）',
            noteKo: '기사님, 서귀포 솔동산로 호텔연으로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '⚠️ 晚间晚餐提醒：안거리밖거리 20:00 截单（去温泉 20:30 回城赶不上，只在放弃温泉直接回西归浦时吃）！泡完温泉 20:30 回城可吃 기억나는집（记忆之家海鲜锅，开到 22:00）或 우정회센타（生鱼片+秋刀鱼饭卷，开到 22:00+），也可顺路在温泉旁吃简餐。'
          },
          waypoints: [
            {
              tag: '泡汤 & 202 东行上车站（17:45–19:30）',
              nameZh: '山房山碳酸温泉（제주산방산탄산온천）',
              nameKo: '제주산방산탄산온천',
              nameEn: 'Sanbangsan Carbonate Hot Springs',
              addressKo: '제주특별자치도 서귀포시 안덕면 사계북로41번길 192',
              lat: 33.24891,
              lng: 126.29874,
              travelMode: 'walking',
              note: '室内裸汤开到 23:00 免泳衣，露天池开到 22:00 需泳衣+帽可现场租；约 19:20–19:30 在门口站（탄산온천）坐 202 路东行直达 서귀포등기소'
            },
            {
              tag: '202 路回城下车站（20:16 抵）',
              nameZh: '西归浦登记所站（서귀포등기소）',
              nameKo: '서귀포등기소',
              nameEn: 'Seogwipo Registry Office Bus Stop',
              addressKo: '제주특별자치도 서귀포시 일주동로 8690 인근',
              lat: 33.25313,
              lng: 126.55979,
              travelMode: 'transit',
              note: '20:16 下车，下坡步行或换公交回 Hotel Yeon（约 20:30），或顺路直接去吃晚餐'
            },
            {
              tag: '泡汤后晚餐首选（开到 22:00）',
              nameZh: '记忆之家海鲜锅（기억나는집）',
              nameKo: '기억나는집',
              nameEn: 'Gieoknaneunjip Seafood Hotpot',
              addressKo: '제주특별자치도 서귀포시 중앙로 6',
              lat: 33.2475,
              lng: 126.5615,
              travelMode: 'walking',
              note: '西归浦老字号鲍鱼海鲜锅，开到 22:00（部分日子 21:30 截单，电话 064-733-8500）；距 Hotel Yeon 步行约 6 分钟'
            },
            {
              tag: '泡汤后晚餐备选（开到 22:00+）',
              nameZh: '友情生鱼片中心（우정회센타）',
              nameKo: '우정회센타',
              nameEn: 'Ujeong Hoe Center',
              addressKo: '제주특별자치도 서귀포시 중앙로54번길 32',
              lat: 33.24966,
              lng: 126.56322,
              travelMode: 'walking',
              note: '每日偶来市场内人气店，主打生鱼片 + 秋刀鱼饭卷，开到 22:00+（常至 23:00，电话 064-733-8522），支持堂食或打包回酒店'
            },
            {
              tag: '仅放弃温泉直返时吃（20:00 截单）',
              nameZh: '안거리밖거리（烤方头鱼+定食）',
              nameKo: '안거리밖거리',
              nameEn: 'Angeoribakgeori',
              addressKo: '제주특별자치도 서귀포시 솔동산로 6-1',
              lat: 33.24423,
              lng: 126.56410,
              travelMode: 'walking',
              note: '⚠️ 20:00 截单！若去泡温泉 20:30 回城会赶不上；仅在坐 17:09 1100-1 放弃温泉直接回西归浦时吃（Hotel Yeon 步行 3 分钟）'
            }
          ],
          dining: [
            {
              mealTag: 'D4 泡汤后晚餐首选 · 海鲜锅（开到 22:00）',
              nameZh: '기억나는집（记忆之家海鲜锅）',
              nameKo: '기억나는집',
              addressKo: '서귀포시 중앙로 6',
              hours: '营业至约 22:00（建议 21:00 前到，电话 064-733-8500）',
              orderKo: '해물탕 소자 하나, 공깃밥 두 개 주세요.',
              orderZh: '海鲜锅小份一锅、两碗米饭。热辣鲜汤极适合爬山+泡汤后回血！',
              howToEat: '先喝鲍鱼章鱼鲜汤暖身，吃到后面可以加拉面煮着吃。'
            },
            {
              mealTag: 'D4 泡汤后晚餐备选 · 生鱼片+秋刀鱼饭卷（开到 22:00+）',
              nameZh: '우정회센타（友情生鱼片中心）',
              nameKo: '우정회센타',
              addressKo: '서귀포시 중앙로54번길 32',
              hours: '每日 11:00–22:00+（常营业至 23:00，电话 064-733-8522）',
              orderKo: '모듬회 소자 하나하고 꽁치김밥 한 줄 주세요.',
              orderZh: '拼盘生鱼片小份 + 秋刀鱼饭卷一条（也可打包带回 Hotel Yeon 吃）。',
              howToEat: '秋刀鱼饭卷趁微温吃最香，包着紫苏叶蘸酱解腻。'
            },
            {
              mealTag: '仅放弃温泉直返西归浦时吃 · 20:00 截单',
              nameZh: '안거리밖거리（烤方头鱼+定食 · 20:00 截单）',
              nameKo: '안거리밖거리',
              addressKo: '서귀포시 솔동산로 6-1',
              hours: '⚠️ 晚市 17:00 起，最后点单 20:00（去温泉赶不上！）',
              orderKo: '정식 2인분하고 왕옥돔구이 하나 주세요.',
              orderZh: '定食两份，加烤方头鱼一条。约 ₩42,000（定食 ₩12,000/份 + 烤方头鱼 ₩18,000）',
              howToEat: '方头鱼从背部顺着刺拆；仅在放弃温泉直接坐 17:09 1100-1 回西归浦时吃。'
            }
          ],
          notes: '爬完汉拿山直接顺路泡碳酸温泉彻底松弛肌肉，20:30 回西归浦吃热海鲜锅或打包生鱼片秋刀鱼饭卷！',
          routeCoords: [
            [33.24891, 126.29874],
            [33.2490, 126.3950],
            [33.25313, 126.55979],
            [33.2475, 126.5615],
            [33.24394, 126.56212]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 5 · 周一 12/21 · 半天假南岸晴天精华：石锅饭 + 正房瀑布 + 柱状节理带 + 帕纳斯/新罗海崖日落
       ====================================================================== */
    {
      id: 'day5',
      dayNum: 5,
      date: '2026-12-21',
      weekday: '周一',
      shortDate: '12/21',
      title: '半天假南岸晴天精华：本地石锅饭 → 正房瀑布 → 柱状节理带 → 帕纳斯/新罗海崖日落',
      baseHotelId: 'yeon',
      weather: {
        temp: '8–9°C',
        condition: '晴朗无雨（0%）· 中文下午预报阵风 45–53 km/h（现场天气与风力待确认，请穿防风外套）',
        rain: '0%',
        wind: '中文下午预报阵风 45–53 km/h（现场天气与风力待确认，穿防风外套！）',
        sunset: '17:27',
        level: 'warn'
      },
      dayAlerts: [
        {
          level: 'warn',
          text: '待确认项提醒：实时公交班次（600 / 520 路）、现场天气与风力、以及柱状节理→海崖花园打车等待时长与费用均标为待确认，请现场核对 Naver Map / Kakao T。'
        },
        {
          level: 'info',
          text: '只请半天假（13:30 出门）：上午在 Hotel Yeon 安心办公 + 歇腿，同时完成新罗/乐天网上免税店最后下单（首尔调货约 14:30 / 济州约 18:30 截单）。'
        },
        {
          level: 'warn',
          text: '防风提醒：中文海边下午预报阵风 45–53 km/h（现场天气与风力待确认），出门务必穿防风外套！日落去帕纳斯挑高全海景大堂 + 新罗 숨비정원 树篱海崖观景台，不去沙滩吹沙。'
        },
        {
          level: 'info',
          text: '腿疼备选（已修正 202 路错误）：若 13:30 下楼梯腿明显疼不走正房瀑布台阶，切去山房山温泉需：중앙로터리 14:34 坐 510 路 → 서귀포버스터미널 14:53 → 换 14:58 202 路（注意：选“사계(산방산 경유)”标 X 的班次才停 탄산온천，经山房山的车反而停不到温泉！）→ 约 15:40 到温泉；回程直达 서귀포등기소（17:59 / 18:39 / 19:19 / 19:59 / 20:39）。'
        },
        {
          level: 'critical',
          text: '22:00 前必做：Hotel Yeon 前台 22:00–09:00 无人值守，今晚 22:00 前务必确认明早 07:55 退房与钥匙交接（坐 08:15 600 路去机场）。'
        }
      ],
      legs: [
        {
          id: 'd5-leg1',
          stepNum: 1,
          time: '13:30 – 15:20',
          title: '本地石锅饭午餐三选一（13:30–14:30）→ 步行逛正房瀑布（14:50 到、15:20 离开）',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon → 西归洞本地石锅饭三选一（13:30–14:30）',
            koName: '오마제주의솥밥이야기',
            walkHint: '13:30 下楼步行约 10–12 分到西归洞石锅饭圈（三家全经 Kakao 实时确认周一午市营业，14:30 吃完）；饭后步行 18–20 分钟至正房瀑布（14:50 到、15:20 离开，留足 14 分钟从容走到 서복전시관 站）',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '石锅饭三选一 + 步行逛正房瀑布（14:50–15:20）',
            directionKo: '오마제주의솥밥이야기 → 정방폭포',
            directionZh: '13:30–14:30 吃本地石锅饭，步行 18–20 分逛正房瀑布（14:50 到、15:20 离开）；留足 14 分钟从容走到 서복전시관 站乘 15:39 600 路（实时班次待确认，出门/站台看 Naver Map）',
            interval: '三家石锅饭全确认周一午市营业'
          },
          alighting: {
            zhName: '正房瀑布（정방폭포 · 14:50–15:20，门票 ₩2,000）',
            koName: '정방폭포',
            duration: '午餐 13:30–14:30 + 步行 18–20 分 + 游览 30 分',
            fare: '石锅饭 8,000–15,000 KRW + 瀑布门票 2,000 KRW',
            tmoneyHint: '正房瀑布需上下海岸台阶；若 13:30 下楼梯腿明显疼，可直接改走顶部「腿疼备选」去山房山温泉'
          },
          taxiPlanB: {
            duration: '石锅饭店打车到正房瀑布约 4 分钟',
            costKrw: '起步价 ~4,300 KRW',
            costCny: '≈ ¥22',
            note: '若饭后超过 14:35 或想省脚力，起步价打车 4 分钟直达正房瀑布入口'
          },
          taxiCard: {
            destKo: '정방폭포',
            addressKo: '제주특별자치도 서귀포시 칠십리로214번길 37',
            destZh: '正房瀑布（西归浦）',
            noteKo: '기사님, 정방폭포 입구로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '正房瀑布 14:50 到、15:20 离开！留足 14 分钟从容走到 서복전시관 站赶 15:39 600 路（实时班次待确认，出门/站台看 Naver Map）；出门前务必穿防风外套（现场天气与风力待确认）！'
          },
          waypoints: [
            {
              tag: '首推石锅饭（周一 07:00–16:00）',
              nameZh: 'Oma Jeju 锅饭故事（오마제주의솥밥이야기）',
              nameKo: '오마제주의솥밥이야기',
              nameEn: 'Oma Jeju Sotbap Story',
              addressKo: '제주특별자치도 서귀포시 서귀동 298-3',
              lat: 33.2514,
              lng: 126.5605,
              travelMode: 'walking',
              note: 'Kakao 实时确认周一 07:00–16:00 营业；Oma 家常锅饭 ₩12,000、辣炒猪肉锅饭 제육솥밥 ₩12,000、鲍鱼锅饭 ₩15,000'
            },
            {
              tag: '备选 1 · Kakao 4.8 分（06:00–20:30）',
              nameZh: '三零五零食堂（삼공오공식당）',
              nameKo: '삼공오공식당',
              nameEn: 'Samgong-Ogong Sikdang',
              addressKo: '제주특별자치도 서귀포시 서귀동 299-9',
              lat: 33.2518,
              lng: 126.5609,
              travelMode: 'walking',
              note: '距首推店仅 1 分钟步程，Kakao 4.8 分，周一 06:00–20:30；山蓟菜锅饭 곤드레솥밥 ₩11,000 + 鱿鱼五花肉 ₩11,000'
            },
            {
              tag: '备选 2 · 性价比老店（09:30–20:30）',
              nameZh: '秀珍石锅饭（수진돌솥밥）',
              nameKo: '수진돌솥밥',
              nameEn: 'Sujin Dolsotbap',
              addressKo: '제주특별자치도 서귀포시 서귀동 291-37',
              lat: 33.2500,
              lng: 126.5618,
              travelMode: 'walking',
              note: '周一 09:30–20:30（15:30 午休，午市充裕）；营养石锅饭 영양솥밥 ₩10,000、豆芽石锅饭 ₩8,000'
            },
            {
              tag: '第一站景点（14:50–15:20 · 门票 ₩2,000）',
              nameZh: '正房瀑布（정방폭포）',
              nameKo: '정방폭포',
              nameEn: 'Jeongbang Waterfall',
              addressKo: '제주특별자치도 서귀포시 칠십리로214번길 37',
              lat: 33.2452,
              lng: 126.5714,
              travelMode: 'walking',
              note: '周一 09:00–17:20，门票 ₩2,000；从石锅饭区步行 18–20 分即达，15:20 离开留足 14 分钟从容走向 서복전시관 站'
            }
          ],
          dining: [
            {
              mealTag: 'D5 午餐首推 · 本地石锅饭（周一 07:00–16:00）',
              nameZh: '오마제주의솥밥이야기（Oma Jeju 锅饭故事）',
              nameKo: '오마제주의솥밥이야기',
              addressKo: '서귀포시 서귀동 298-3',
              hours: '周一 07:00–16:00（Kakao 实时确认营业）',
              orderKo: '오마 솥밥 하나, 제육솥밥 하나 주세요. (전복솥밥도 가능)',
              orderZh: 'Oma 家常锅饭 ₩12,000 + 辣炒猪肉锅饭 제육솥밥 ₩12,000（可选鲍鱼锅饭 ₩15,000）。',
              howToEat: '上桌趁热把饭盛到空碗里，往石锅倒热茶/热水盖盖焖锅巴汤（숭늉），14:30 前吃完出发去正房瀑布。'
            },
            {
              mealTag: 'D5 午餐备选 1 · Kakao 4.8 分（06:00–20:30）',
              nameZh: '삼공오공식당（三零五零食堂）',
              nameKo: '삼공오공식당',
              addressKo: '서귀포시 서귀동 299-9',
              hours: '周一 06:00–20:30（Kakao 4.8 分）',
              orderKo: '곤드레솥밥 하나, 오삼불고기 하나 주세요.',
              orderZh: '山蓟菜锅饭 곤드레솥밥 ₩11,000 + 鱿鱼五花肉 ₩11,000。',
              howToEat: '就在首推店隔壁 1 分钟，若首推满座无缝切换；山蓟菜锅饭配酱油拌饭超香。'
            },
            {
              mealTag: 'D5 午餐备选 2 · 实惠石锅饭（15:30 午休）',
              nameZh: '수진돌솥밥（秀珍石锅饭）',
              nameKo: '수진돌솥밥',
              addressKo: '서귀포시 서귀동 291-37',
              hours: '周一 09:30–20:30（15:30 午休）',
              orderKo: '영양솥밥 하나, 콩나물솥밥 하나 주세요.',
              orderZh: '营养石锅饭 영양솥밥 ₩10,000 + 豆芽石锅饭 ₩8,000。',
              howToEat: '朴实本地家常石锅饭，出餐快、价格亲民，14:30 前吃完正好散步去正房瀑布。'
            }
          ],
          guide: {
            placeTitle: '正房瀑布 · 亚洲罕见直接落入大海的海岸瀑布',
            whatToSee: '23 米高的瀑布从黑色玄武岩绝壁直冲入海，晴天水雾里常能看到彩虹。',
            howToSee: '沿台阶下到海边乱石滩仰望瀑布全景，海边礁石湿滑切勿踩湿处；15:20 离开正房瀑布，留足 14 分钟从容走到 서복전시관 站。',
            history: '相传秦朝方士徐福寻不老草曾泊舟于此，崖壁刻有「徐市过之」，旁边的徐福展示馆正由此得名。'
          },
          notes: '上午在 Hotel Yeon 办公 + 歇腿 + 完成网上免税店最后下单，13:30–14:30 从容吃现焖石锅饭，14:50–15:20 逛正房瀑布。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.2500, 126.5618],
            [33.2514, 126.5605],
            [33.2452, 126.5714]
          ]
        },
        {
          id: 'd5-leg2',
          stepNum: 2,
          time: '15:39 – 16:45',
          title: '서복전시관 乘 15:39 600 路（实时班次待确认）→ 16:12 到 ICC → 16:22–16:45 逛柱状节理带',
          mode: 'bus600',
          boarding: {
            zhName: '徐福展示馆站（서복전시관 · 15:39 600 路，实时班次待确认）',
            koName: '서복전시관',
            walkHint: '15:20 离开正房瀑布（留足 14 分钟从容走到 서복전시관 站），乘 15:39 的 600 路（实时班次待确认，出门/站台看 Naver Map；约 33 分，16:12 到 ICC）',
            lat: 33.2447,
            lng: 126.5709
          },
          transit: {
            lineBadge: '600 路（15:39 发 · 实时班次待确认）',
            directionKo: '제주국제컨벤션센터(ICC) · 공항 방면',
            directionZh: '600 路约 33 分直达 ICC 济州国际会议中心（16:12 抵），下车步行约 10 分钟逛大浦柱状节理带（16:22–16:45，17:10 关门）；注意 651/652 路虽经 서복전시관 但不到 ICC',
            interval: '15:39 班次（实时班次待确认，出门/站台看 Naver Map；早吃完可看 ~14:50 班）'
          },
          alighting: {
            zhName: '柱状节理带（주상절리대 · 16:22–16:45，17:10 关门，门票 ₩2,000）',
            koName: '주상절리대',
            duration: '600 路 33 分 + 步行 10 分 + 游览 23 分',
            fare: '600 路短途刷 T-money + 门票 2,000 KRW',
            tmoneyHint: '600 路上车报目的地「컨벤션센터」刷 T-money，下车再刷一次；16:45 离园打车去帕纳斯/新罗看 17:27 日落'
          },
          taxiPlanB: {
            duration: '正房瀑布打车到柱状节理带约 22 分钟',
            costKrw: '~17,000 KRW',
            costCny: '≈ ¥85',
            note: '若现场 Naver Map 显示错过 15:39 600 路，可直接打车去柱状节理带，确保赶上 17:10 关门与 17:27 日落'
          },
          taxiCard: {
            destKo: '중문대포해안 주상절리대',
            addressKo: '제주특별자치도 서귀포시 이어도로 36-24',
            destZh: '中文大浦海岸柱状节理带',
            noteKo: '기사님, 중문 대포 주상절리대로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '实时班次待确认（出门/站台看 Naver Map）！防坐错车：651 / 652 路虽经 서복전시관 但不到 ICC，认准 600 路（往机场/中文）。柱状节理带 17:10 关门，16:22–16:45 游览刚好衔接 17:27 日落！'
          },
          waypoints: [
            {
              tag: '600 路上车站（15:39 · 实时班次待确认）',
              nameZh: '徐福展示馆站（서복전시관）',
              nameKo: '서복전시관',
              nameEn: 'Seobok Exhibition Hall Bus Stop',
              addressKo: '제주특별자치도 서귀포시 칠십리로 156-8',
              lat: 33.2447,
              lng: 126.5709,
              travelMode: 'walking',
              note: '15:20 离开正房瀑布留足 14 分钟走到站台，乘 15:39 600 路（实时班次待确认，出门/站台看 Naver Map）约 33 分到 ICC'
            },
            {
              tag: '600 路下车站（16:12 抵）',
              nameZh: 'ICC 济州国际会议中心（제주국제컨벤션센터）',
              nameKo: '제주국제컨벤션센터',
              nameEn: 'ICC Jeju',
              addressKo: '제주특별자치도 서귀포시 중문관광로 224',
              lat: 33.24127,
              lng: 126.42450,
              travelMode: 'transit',
              note: '16:12 下车，往南步行约 10 分钟抵柱状节理带入口'
            },
            {
              tag: '第二站景点（16:22–16:45 · 门票 ₩2,000）',
              nameZh: '大浦柱状节理带（주상절리대）',
              nameKo: '주상절리대',
              nameEn: 'Jusangjeolli Cliff',
              addressKo: '제주특별자치도 서귀포시 이어도로 36-24',
              lat: 33.2377,
              lng: 126.4253,
              travelMode: 'walking',
              note: '周一 09:00–17:10，全年无休，门票 ₩2,000；16:45 离园打车前往帕纳斯/新罗海崖看 17:27 日落'
            }
          ],
          guide: {
            placeTitle: '大浦柱状节理带 · 玄武岩六角石柱与冬日怒涛',
            whatToSee: '汉拿山喷出的玄武岩熔岩流入中文海域遇冷急缩，裂成一排排高约 20 米、整齐如人工雕琢的六角形石柱。',
            howToSee: '顺着木栈道绕观景台一圈约 20–25 分钟，预报下午阵风 45–53 km/h（现场天气与风力待确认），拍浪花撞击玄武岩极有气势，护好帽子和手机。',
            history: '韩国天然纪念物第 443 号，是济州世界地质公园的核心地标之一。'
          },
          notes: '15:39 600 路（实时班次待确认，出门/站台看 Naver Map）→ 16:12 到 ICC → 16:22–16:45 逛柱状节理带不紧不赶。',
          routeCoords: [
            [33.2447, 126.5709],
            [33.2490, 126.5074],
            [33.24127, 126.42450],
            [33.2377, 126.4253]
          ]
        },
        {
          id: 'd5-leg3',
          stepNum: 3,
          time: '16:45 – 17:40',
          title: '柱状节理带打车去帕纳斯/新罗海崖花园（等车与费用待确认）→ 17:27 日落 → 17:40 离开',
          mode: 'taxi',
          boarding: {
            zhName: '柱状节理带入口打车（约 5 分车程 + 等车预留；也可顺眼看 ICC 站台 520/600 路）',
            koName: '중문대포해안 주상절리대',
            walkHint: '16:45 逛完柱状节理带后用 Kakao T 打车去帕纳斯 / 新罗海崖花园（打车等待时间与费用待确认，约 5 分钟车程 + 等车预留）；若走到 ICC 站台也可顺眼看 520/600 路实时到站',
            lat: 33.2377,
            lng: 126.4253
          },
          transit: {
            lineBadge: '打车约 5 分（等待时长与费用待确认）· 可顺看 ICC 520/600 路',
            directionKo: '주상절리대 → 파르나스 호텔 제주 → 제주신라호텔 숨비정원',
            directionZh: '先逛帕纳斯 30m 挑高全海景大堂 + Fondmer Lounge 喝咖啡俯瞰中文海滩 → 隔壁走 3 分穿新罗 숨비정원 海崖花园（树篱挡风）看 17:27 日落 → 17:40 离开（比此前提前 5 分钟，从容走到公交站）',
            interval: 'Kakao T 打车等待时长与费用待确认（约 5 分车程 + 等车预留）；520/600 路实时班次待确认'
          },
          alighting: {
            zhName: '帕纳斯酒店 / 新罗酒店 숨비정원 海崖花园（17:27 日落 · 17:40 离开）',
            koName: '제주신라호텔',
            duration: '打车约 5 分（含等车预留）+ 帕纳斯/新罗海崖日落至 17:40',
            fare: '打车费用待确认（预估起步价附近，以 Kakao T 为准；度假村花园免费）',
            tmoneyHint: '全免费穿行五星度假村大堂与海崖花园！树篱挡风 + 俯瞰中文海滩全景（现场天气与风力待确认），17:40 离开从容走向公交站'
          },
          taxiPlanB: {
            duration: '柱状节理带打车到帕纳斯酒店约 5 分钟（等待时长待确认）',
            costKrw: '待确认（预估 ~5,000 KRW）',
            costCny: '待确认（≈ ¥25）',
            note: '打车等待时间与费用待确认，现场以 Kakao T 实查为准；若顺路经 ICC 站台见 520/600 路将到也可改乘公交'
          },
          taxiCard: {
            destKo: '파르나스 호텔 제주',
            addressKo: '제주특별자치도 서귀포시 중문관광로72번길 100',
            destZh: '济州帕纳斯酒店（中文观光区）',
            noteKo: '기사님, 중문 파르나스 호텔 제주 로비로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '柱状节理→海崖花园打车等待时间与费用待确认，请现场核对 Kakao T（也可顺眼看 ICC 站台 520/600 路）。17:27 看日落 → 17:40 离开（提前 5 分钟从容走到 중문색달해수욕장 입구 站赶 18:02 520 路）！'
          },
          waypoints: [
            {
              tag: '出发点（16:45 打车 · 等车与费用待确认）',
              nameZh: '大浦柱状节理带 / ICC 站台（주상절리대 / ICC）',
              nameKo: '제주국제컨벤션센터',
              nameEn: 'Jusangjeolli / ICC Jeju',
              addressKo: '제주특별자치도 서귀포시 중문관광로 224',
              lat: 33.24127,
              lng: 126.42450,
              travelMode: 'driving',
              note: '16:45 逛完柱状节理带直接 Kakao T 打车（约 5 分车程 + 等车预留，等待时长与费用待确认），也可顺眼看 ICC 站台 520/600 路'
            },
            {
              tag: '五星度假村 ① · 30m 全海景大堂 + 咖啡',
              nameZh: '济州帕纳斯酒店（파르나스 호텔 제주）',
              nameKo: '파르나스 호텔 제주',
              nameEn: 'Parnas Hotel Jeju',
              addressKo: '제주특별자치도 서귀포시 중문관광로72번길 100',
              lat: 33.2463,
              lng: 126.4090,
              travelMode: 'driving',
              note: '30m 挑高全海景大堂免费进入，Fondmer Lounge 喝咖啡俯瞰中文海滩与落日海景'
            },
            {
              tag: '五星度假村 ② · 17:27 海崖日落（17:40 离开）',
              nameZh: '济州新罗酒店 · 숨비정원 海崖花园（제주신라호텔）',
              nameKo: '제주신라호텔',
              nameEn: 'The Shilla Jeju',
              addressKo: '제주특별자치도 서귀포시 중문관광로72번길 75',
              lat: 33.2474,
              lng: 126.4080,
              travelMode: 'walking',
              note: '帕纳斯隔壁步行 3 分钟，免费穿 숨비정원 花园直通海崖观景台看 17:27 日落，树篱天然挡风；17:40 离开走去公交站'
            },
            {
              tag: '五星度假村 ③ · 可选顺路打卡（走 5 分）',
              nameZh: '济州乐天酒店 · 城堡风车花园（롯데호텔 제주）',
              nameKo: '롯데호텔 제주',
              nameEn: 'Lotte Hotel Jeju',
              addressKo: '제주특별자치도 서귀포시 중문관광로72번길 35',
              lat: 33.2485,
              lng: 126.4106,
              travelMode: 'walking',
              note: '新罗隔壁步行 5 分钟，偶来 8 号线穿过，若时间充裕可顺路打卡（注意 17:40 前出发去公交站）'
            }
          ],
          dining: [
            {
              mealTag: 'D5 日落咖啡 · 30m 挑高全海景大堂（16:55–17:15）',
              nameZh: '帕纳斯酒店 Fondmer Lounge（파르나스 호텔 제주）',
              nameKo: '파르나스 호텔 제주',
              addressKo: '서귀포시 중문관광로72번길 100',
              hours: '大堂酒廊日常营业（免房客也可进入）',
              orderKo: '따뜻한 아메리카노 한 잔, 따뜻한 라떼 한 잔 주세요.',
              orderZh: '热美式/热拿铁俯瞰中文海滩全景（留肚子回西归浦吃 천짓골 黑猪肉）。',
              howToEat: '在 30m 挑高玻璃幕墙前喝杯热咖啡暖身，17:10 左右步行 3 分钟去新罗 숨비정원 海崖观景台看 17:27 日落，17:40 离开去公交站。'
            }
          ],
          notes: '16:45 柱状节理带打车去帕纳斯/新罗（等待时间与费用待确认，也可顺眼看 ICC 站台 520/600 路）；17:27 看日落、17:40 离开（现场天气与风力待确认）。',
          routeCoords: [
            [33.2377, 126.4253],
            [33.24127, 126.42450],
            [33.2463, 126.4090],
            [33.2474, 126.4080],
            [33.2485, 126.4106]
          ]
        },
        {
          id: 'd5-leg4',
          stepNum: 4,
          time: '17:40 – 18:47',
          title: '17:40 离开海崖花园步行至站台 → 18:02 乘 520 路（实时班次待确认）→ 18:47 到中央环岛',
          mode: 'bus202',
          boarding: {
            zhName: '中文色达海滩入口站（중문색달해수욕장 입구 · 18:02 520 路，实时班次待确认）',
            koName: '중문색달해수욕장 입구',
            walkHint: '17:40 离开海崖花园（比此前提前 5 分钟，从容步行至 중문색달해수욕장 입구 站），乘 18:02 的 520 路回西归浦（实时班次待确认，站台看 Naver Map）',
            lat: 33.2458,
            lng: 126.4126
          },
          transit: {
            lineBadge: '520 路（18:02 发 · 实时班次待确认）',
            directionKo: '중앙로터리 · 솔동산입구 방면',
            directionZh: '18:02 经停 중문색달해수욕장 입구（实时班次待确认，核对 Naver Map）→ 18:47 到中央环岛（중앙로터리，直接去 천짓골 晚餐可在此下车）→ 回 Hotel Yeon 可多坐至 ~18:53 솔동산입구',
            interval: '18:02 班次（实时班次待确认，站台请核对 Naver Map）'
          },
          alighting: {
            zhName: '中央环岛站（중앙로터리 · 18:47，回酒店可坐至 ~18:53 솔동산입구）',
            koName: '중앙로터리',
            duration: '步行至站台 + 520 路约 45 分（18:47 到 중앙로터리 / ~18:53 到 솔동산입구）',
            fare: '1,150 KRW（刷 T-money）',
            tmoneyHint: '直接去吃 천짓골 水煮黑猪肉：18:47 在 중앙로터리 下车步行 3 分钟最顺；先回 Hotel Yeon 可多坐至 ~18:53 솔동산입구！'
          },
          taxiPlanB: {
            duration: '新罗/帕纳斯打车回西归浦约 22 分钟',
            costKrw: '~18,000 KRW',
            costCny: '≈ ¥90',
            note: '17:40 离开花园从容衔接 18:02 520 路；若实时班次有变可现场 Kakao T 打车回西归浦'
          },
          taxiCard: {
            destKo: '천짓골식당 (서귀포 중앙로)',
            addressKo: '제주특별자치도 서귀포시 중앙로41번길 4',
            destZh: '天地骨餐厅（西归浦中央路）',
            noteKo: '기사님, 서귀포 중앙로 천짓골식당으로 가주세요.'
          },
          gateAlert: {
            level: 'info',
            text: '520 路 18:02 实时班次待确认，请现场核对 Naver Map。直接吃晚餐：18:47 在 중앙로터리 下车步行 3 分钟到 천짓골；回 Hotel Yeon 可多坐至 ~18:53 的 솔동산입구。'
          },
          waypoints: [
            {
              tag: '520 路回程上车站（18:02 · 实时班次待确认）',
              nameZh: '中文色达海滩入口站（중문색달해수욕장 입구）',
              nameKo: '중문색달해수욕장 입구',
              nameEn: 'Jungmun Saekdal Beach Entrance Stop',
              addressKo: '제주특별자치도 서귀포시 색달동 중문관광로',
              lat: 33.2458,
              lng: 126.4126,
              travelMode: 'walking',
              note: '17:40 离开海崖花园从容步行至站台，乘 18:02 520 路往西归浦方向（实时班次待确认，核对 Naver Map）'
            },
            {
              tag: '直接去晚餐下车站（18:47 抵）',
              nameZh: '西归浦中央环岛站（중앙로터리）',
              nameKo: '중앙로터리',
              nameEn: 'Seogwipo Jungang Rotary',
              addressKo: '제주특별자치도 서귀포시 중앙로 중앙로터리',
              lat: 33.2517,
              lng: 126.5598,
              travelMode: 'transit',
              note: '18:47 到站，步行 3–4 分钟约 19:00 抵 천짓골（或备选 네거리식당）'
            },
            {
              tag: '回 Hotel Yeon 可多坐至此站（~18:53 抵）',
              nameZh: '松东山入口站（솔동산입구）',
              nameKo: '솔동산입구',
              nameEn: 'Soldongsan Entrance Bus Stop',
              addressKo: '제주특별자치도 서귀포시 솔동산로 인근',
              lat: 33.2445,
              lng: 126.5612,
              travelMode: 'transit',
              note: '回 Hotel Yeon 可多坐至 ~18:53 솔동산입구，下车步行 2 分钟即回酒店'
            }
          ],
          notes: '17:40 离开海崖花园 → 18:02 乘 520 路（实时班次待确认）→ 18:47 到中央环岛（回 Hotel Yeon 可多坐至 ~18:53 솔동산입구）。',
          routeCoords: [
            [33.2458, 126.4126],
            [33.2490, 126.5074],
            [33.2517, 126.5598],
            [33.2445, 126.5612]
          ]
        },
        {
          id: 'd5-leg5',
          stepNum: 5,
          time: '19:00 – 20:45',
          title: '约 19:00 济州收官晚餐：천짓골 水煮黑猪肉（备选 네거리식당）→ 22:00 前确认周二早退房',
          mode: 'walk',
          boarding: {
            zhName: '中央环岛 / Hotel Yeon（步行 3–7 分，约 19:00 开吃）',
            koName: '중앙로터리',
            walkHint: '18:47 中央环岛下车步行 3–4 分钟约 19:00 抵 1992 老店 천짓골（天地骨，水煮白切黑猪肉 돔베고기，周一 17:30–21:30，距酒店 480m）；若排队太长切 네거리식당（带鱼，20:40 截单）',
            lat: 33.2517,
            lng: 126.5598
          },
          transit: {
            lineBadge: '约 19:00 收官晚餐 + 22:00 前确认早退房',
            directionKo: '천짓골 (돔베고기) → 호텔연',
            directionZh: '饭后步行 480m（约 7 分钟）回 Hotel Yeon，务必在 22:00 前找前台确认周二早 07:55 退房与钥匙交接',
            interval: '천짓골 17:30–21:30 / 네거리식당 20:40 截单'
          },
          alighting: {
            zhName: '천짓골（天地骨黑猪肉 · 19:00–20:45）→ Hotel Yeon（22:00 前确认退房）',
            koName: '천짓골',
            duration: '晚餐约 105 分钟（19:00–20:45）',
            fare: '半份 300g 30,000 KRW（≈ ¥150）',
            tmoneyHint: '22:00 前务必回 Hotel Yeon 前台确认周二早退房、早餐篮与钥匙交接！'
          },
          taxiPlanB: {
            duration: '步行即可（距酒店 480m）',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '吃完正好散步 7 分钟回 Hotel Yeon 消食'
          },
          taxiCard: {
            destKo: '호텔연 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
            destZh: 'Hotel Yeon（西归浦延酒店）',
            noteKo: '기사님, 서귀포 솔동산로 호텔연으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '睡前必做：22:00 前务必找 Hotel Yeon 前台确认周二早 07:55 退房与钥匙交接（前台 22:00–09:00 无人值守）！周二早 07:30 起床坐 08:15 的 600 路去机场，今晚把行李收好。'
          },
          waypoints: [
            {
              tag: '收官晚餐首选（1992 老店 · 17:30–21:30）',
              nameZh: '天地骨水煮黑猪肉（천짓골）',
              nameKo: '천짓골',
              nameEn: 'Cheonjitgol (Dombe Gogi)',
              addressKo: '제주특별자치도 서귀포시 중앙로41번길 4',
              lat: 33.2485,
              lng: 126.5607,
              travelMode: 'walking',
              note: 'Kakao 4.1 分 / 149 评，1992 老店，水煮白切黑猪肉 돔베고기 半份 300g ₩30,000，距酒店 480m'
            },
            {
              tag: '排队太长备选（20:40 截单）',
              nameZh: '十字路口食堂（네거리식당 · 带鱼）',
              nameKo: '네거리식당',
              nameEn: 'Negeori Sikdang',
              addressKo: '제주특별자치도 서귀포시 서문로29번길 20',
              lat: 33.2514,
              lng: 126.5595,
              travelMode: 'walking',
              note: '若 천짓골 排队太长或不想再吃猪肉时切此，带鱼料理，最后点单 20:40'
            },
            {
              tag: '22:00 前必回前台确认周二早退房',
              nameZh: 'Hotel Yeon（西归浦延酒店）',
              nameKo: '호텔연',
              nameEn: 'Hotel Yeon Seogwipo',
              addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
              lat: 33.24394,
              lng: 126.56212,
              travelMode: 'walking',
              note: '前台 22:00–09:00 无人值守！22:00 前确认周二早 07:55 退房与钥匙交接'
            }
          ],
          dining: [
            {
              mealTag: 'D5 晚餐首选 · 1992 老店水煮黑猪肉（19:00–20:45）',
              nameZh: '천짓골（天地骨 · 돔베고기）',
              nameKo: '천짓골',
              addressKo: '서귀포시 중앙로41번길 4',
              hours: '周一 17:30–21:30（距酒店 480m）',
              orderKo: '흑돼지 돔베고기 반접시하고 공깃밥 두 개 주세요.',
              orderZh: '水煮白切黑猪肉半份（300g ₩30,000）+ 两碗米饭（胃口大可点整份 한접시）。',
              howToEat: '温热的白切黑猪肉切片配虾酱（새우젓）、蒜片与包菜吃，清香不油腻；若遇长队果断切备选 네거리식당。'
            },
            {
              mealTag: 'D5 晚餐备选 · 带鱼料理（20:40 截单）',
              nameZh: '네거리식당（十字路口食堂 · 带鱼）',
              nameKo: '네거리식당',
              addressKo: '서귀포시 서문로29번길 20',
              hours: '最后点单 20:40',
              orderKo: '갈치조림 소자 하나, 공깃밥 두 개 주세요. 덜 맵게 해 주세요.',
              orderZh: '炖带鱼小份 + 两碗米饭，少辣（亦可点烤带鱼 갈치구이 / 带鱼汤 갈치국）。',
              howToEat: '先吃入味白萝卜再拆鱼刺；吃完步行 8 分钟回 Hotel Yeon，22:00 前确认周二早退房。'
            }
          ],
          notes: '明早 07:30 起床、07:55 推行李出门、08:15 坐 600 路直达济州机场（09:57 到）。',
          routeCoords: [
            [33.2517, 126.5598],
            [33.2485, 126.5607],
            [33.24394, 126.56212]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 6 · 周二 12/22 · 08:15 坐 600 路直达机场 → 12:30 春秋航空 CJU→CAN
       ====================================================================== */
    {
      id: 'day6',
      dayNum: 6,
      date: '2026-12-22',
      weekday: '周二',
      shortDate: '12/22',
      title: '返程日（12:30 春秋航空 CJU→CAN）：07:30 起床 → 08:15 600 路 → 09:57 抵机场',
      baseHotelId: 'yeon',
      weather: {
        temp: '5–11°C',
        condition: '多云转晴 · 零降雨',
        rain: '0mm',
        wind: '微风',
        sunset: '17:27',
        level: 'best'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '已核实 12:30 春秋航空（CJU→CAN）起飞：07:30 起床 → 07:55 离开 Hotel Yeon → 坐 08:15 的 600 路 → 09:57 抵济州国际机场（提前 2 小时 33 分，多睡 50 分钟！）。保留 07:25 提前班次（09:07 到）；若 08:28 未见来车则打车兜底（约 70 分）。'
        }
      ],
      legs: [
        {
          id: 'd6-leg1',
          stepNum: 1,
          time: '07:30 – 08:05',
          title: '07:30 起床吃早餐篮 → 07:55 离开 Hotel Yeon → 步行 8–10 分至 샛기정공원[북]',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon（按昨晚约定自助还钥匙）',
            koName: '호텔연',
            walkHint: '07:30 起床吃早餐篮 → 07:55 准时推行李出门（直线 480m 带行李步行 8–10 分钟）→ 08:05 到 샛기정공원[북] 北侧站台',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '步行 8–10 分钟（带行李）',
            directionKo: '샛기정공원[북] 정류장 (공항 방면)',
            directionZh: '务必站到北侧（往济州机场方向）站台！',
            interval: '08:05 前到站等 08:15 班次（早起也可坐 07:25）'
          },
          alighting: {
            zhName: '샛기정공원[북] 北侧站台（600 路往机场）',
            koName: '샛기정공원[북]',
            duration: '步行约 8–10 分钟',
            fare: '免费',
            tmoneyHint: '确认护照、电子机票、T-money 卡（每人余额 ≥ 5,500 KRW）全部随身'
          },
          taxiPlanB: {
            duration: '步行 8–10 分钟',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '比原 06:15 起床方案多睡 50 分钟，从容推行李到站'
          },
          taxiCard: {
            destKo: '샛기정공원 버스정류장 (600번 공항방면)',
            addressKo: '제주특별자치도 서귀포시 동홍동 샛기정공원',
            destZh: '600 路 샛기정공원 往机场站台',
            noteKo: '기사님, 600번 공항 가는 샛기정공원 정류장으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: 'Hotel Yeon 前台 09:00 才上班，今早无人值守，按昨晚确认的方式放好钥匙即可离开。'
          },
          notes: '08:05 站定北侧站台，留足 10 分钟余量等 08:15 发车。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.2453, 126.5601],
            [33.24669, 126.55814]
          ]
        },
        {
          id: 'd6-leg2',
          stepNum: 2,
          time: '08:15 – 09:57',
          title: '08:15 坐 600 路 → 09:57 抵济州机场 → 办托运 + 安检 + 3F 14–15 号登机口对面 인도장 提免税品',
          mode: 'bus600',
          boarding: {
            zhName: '샛기정공원 北侧站台（샛기정공원[북] · 往机场）',
            koName: '샛기정공원[북]',
            walkHint: '08:15 准时上 600 路，大行李放车底行李舱（更早班次 07:25 → 09:07 到）',
            lat: 33.24669,
            lng: 126.55814
          },
          transit: {
            lineBadge: '600 路 机场豪华大巴（08:15 班次）',
            directionKo: '제주국제공항 방면',
            directionZh: '往济州国际机场终点站（预计 09:57 抵达，距 12:30 起飞提前 2 小时 33 分，办托运 + 安检 + 提免税品绰绰有余）',
            interval: '提前班次 07:25（09:07 到）· 08:28 未见来车立刻打车'
          },
          alighting: {
            zhName: '济州国际机场（3F 国际出发 → 14–15 号登机口对面 인도장 提新罗/乐天免税品）',
            koName: '제주국제공항',
            duration: '约 102 分钟（09:57 抵达）',
            fare: '5,500 KRW/人（刷 T-money）',
            tmoneyHint: '安检出境后，直奔 3F 14–15 号登机口对面免税品提货处「인도장」取号提新罗/乐天免税品！备好护照与电子机票'
          },
          taxiPlanB: {
            duration: '兜底打车约 70 分钟（47km）',
            costKrw: '~45,000 KRW',
            costCny: '≈ ¥230',
            note: '若 08:28 仍未见 600 路来车，立即叫出租车直奔机场！'
          },
          taxiCard: {
            destKo: '제주국제공항 (국제선 출발)',
            addressKo: '제주특별자치도 제주시 공항로 2',
            destZh: '济州国际机场（国际出发厅）',
            noteKo: '기사님, 제주국제공항 국제선 출발층으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '落地流程：值机托运 → 出境安检 → 直奔 3F 14–15 号登机口对面「인도장」取号提新罗/乐天免税品 → 12:30 春秋航空 CJU→CAN 起飞！'
          },
          notes: '祝旅途平安顺遂！',
          routeCoords: [
            [33.24669, 126.55814],
            [33.2455, 126.4950],
            [33.2520, 126.4120],
            [33.3150, 126.3520],
            [33.3920, 126.3820],
            [33.4550, 126.4450],
            [33.48990, 126.49373],
            [33.5066, 126.4929]
          ]
        }
      ]
    }
  ]
};
