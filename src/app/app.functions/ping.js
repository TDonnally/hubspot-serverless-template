exports.main = async (context = {}) => {
  try {
    let parsed = {};
    const b = context.body;
    if (b) {
      if (typeof b === 'string') {
        try { parsed = JSON.parse(b); } catch { parsed = { _raw: b }; }
      } else {
        parsed = b;
      }
    }

    const payload = {
      ok: true,
      message: "Project function alive",
      got: parsed,
      meta: {
        method: context.method || null,
        path: context.path || null,
        requestId: context.requestId || null
      }
    };

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)           
    };
  } catch (err) {
    
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: false, error: String(err && err.message || err) })
    };
  }
};