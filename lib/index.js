import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "徒步安全";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "hike_safe",
    description: "徒步安全：按参数返回徒步登山方案。",
    parameters: {"scene":{"type":"string","description":"场景（迷路/雷雨/失温/中暑/扭伤/遇野生动物），默认迷路"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const scene = a.scene || "迷路";
  const rows = {
    "迷路": { act: "原地等待+哨子（三短三长三短）+打开轨迹", avoid: "天黑后乱走", why: "走散90%因继续走" },
    "雷雨": { act: "立即下撤到低处/树林，远离山顶和高树", avoid: "山顶/水边/孤立树下", why: "山顶易遭雷击" },
    "失温": { act: "换干衣+保温+进食热水", avoid: "喝酒取暖（扩张血管散热）", why: "失温先兆：寒战说话含糊" },
    "中暑": { act: "阴凉处降温（湿毛巾/扇风）+补水", avoid: "正午暴晒前行", why: "中午11-15点最危险" },
    "扭伤": { act: "RICE：休息/冰敷/加压/抬高", avoid: "继续负重走", why: "扭伤继续走会加重" },
    "遇野生动物": { act: "保持距离勿挑衅，熊遇黑熊装死/缓慢后退", avoid: "投喂/拍照靠近", why: "保持距离是底线" },
  };
  const r = rows[scene] || rows["迷路"];
  return { output: { scene, act: r.act, avoid: r.avoid, why: r.why, note: "徒步安全：结伴而行、告知行程、查天气、带哨子（求救信号）、手机留电。" } };
})(args),
  }));
}

export { apply, inject, name };
