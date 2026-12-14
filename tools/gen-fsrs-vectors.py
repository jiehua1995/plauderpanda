# -*- coding: utf-8 -*-
"""用官方 py-fsrs 5.1.0 生成测试向量，供 tools/test-fsrs.mjs 对照校验。
   固定 enable_fuzzing=False 以保证确定性。
"""
import json
import os
from datetime import datetime, timedelta, timezone
from fsrs import Card, Scheduler, Rating

OUT = os.path.join(os.path.dirname(__file__), "fixtures")
os.makedirs(OUT, exist_ok=True)

scheduler = Scheduler(enable_fuzzing=False)

# 场景：时间戳（UTC 毫秒）与评分序列
scenarios = []

# 1. 学习步骤：Again/Hard/Good/Easy 组合
t0 = datetime(2026, 1, 10, 8, 0, 0, tzinfo=timezone.utc)
scenarios.append({
    "name": "learning_steps_mix",
    "steps": [
        (t0, 3), (t0 + timedelta(minutes=10), 3), (t0 + timedelta(minutes=25), 1),
        (t0 + timedelta(minutes=26), 2), (t0 + timedelta(minutes=36), 3),
        (t0 + timedelta(days=3), 4), (t0 + timedelta(days=20), 3),
        (t0 + timedelta(days=21), 1), (t0 + timedelta(days=21, minutes=10), 3),
        (t0 + timedelta(days=45), 2), (t0 + timedelta(days=80), 3), (t0 + timedelta(days=200), 4),
    ],
})

# 2. 全 Good 长序列，跨 DST 切换（欧洲 2026-03-29 / 2026-10-25）
t1 = datetime(2026, 3, 1, 7, 30, 0, tzinfo=timezone.utc)
steps = []
cur = t1
for i, r in enumerate([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]):
    steps.append((cur, r))
    cur = cur + timedelta(days=[1, 3, 7, 15, 25, 40, 70, 110, 160, 250][i])
scenarios.append({"name": "all_good_dst", "steps": steps})

# 3. 全 Again 与 Hard 混合
t2 = datetime(2026, 10, 20, 23, 55, 0, tzinfo=timezone.utc)
steps2 = []
cur = t2
for i, r in enumerate([1, 1, 2, 2, 1, 3, 1, 2, 3, 4, 1, 3]):
    steps2.append((cur, r))
    cur = cur + timedelta(hours=[0, 0, 1, 12, 24, 48, 72, 120, 240, 480, 10, 30][i])
scenarios.append({"name": "again_hard_mix", "steps": steps2})

# 4. 四种初始评分分别独立测试
for r in (1, 2, 3, 4):
    scenarios.append({
        "name": f"initial_{r}",
        "steps": [(t0, r), (t0 + timedelta(days=1), 3), (t0 + timedelta(days=4), r), (t0 + timedelta(days=30), 3)],
    })

out = []
for sc in scenarios:
    card = Card(card_id=1, due=t0)
    # 使用构造时间作为初始 due 无影响；第一次复习以 steps[0] 时间为准
    records = []
    for (dt, rating) in sc["steps"]:
        card, log = scheduler.review_card(card, Rating(rating), dt)
        records.append({
            "ts": int(dt.timestamp() * 1000),
            "rating": rating,
            "state": int(card.state.value),
            "step": card.step,
            "stability": card.stability,
            "difficulty": card.difficulty,
            "due": int(round(card.due.timestamp() * 1000)),
            "lastReview": int(round(card.last_review.timestamp() * 1000)),
            "retrievabilityAfter": round(card.get_retrievability(dt), 12),
        })
    out.append({"name": sc["name"], "records": records})

path = os.path.join(OUT, "fsrs_vectors.json")
with open(path, "w", encoding="utf-8") as f:
    json.dump({"algorithm": "py-fsrs", "version": "5.1.0", "desiredRetention": 0.9, "vectors": out}, f, ensure_ascii=False, indent=1)
print("wrote", path, "scenarios:", len(out), "reviews:", sum(len(x["records"]) for x in out))
