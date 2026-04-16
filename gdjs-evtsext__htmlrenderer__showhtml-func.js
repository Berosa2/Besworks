
if (typeof gdjs.evtsExt__HTMLRenderer__ShowHTML !== "undefined") {
  gdjs.evtsExt__HTMLRenderer__ShowHTML.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__HTMLRenderer__ShowHTML = {};
gdjs.evtsExt__HTMLRenderer__ShowHTML.idToCallbackMap = new Map();


gdjs.evtsExt__HTMLRenderer__ShowHTML.userFunc0x979cb0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
const html = eventsFunctionContext.getArgument("html");
const x = eventsFunctionContext.getArgument("x");
const y = eventsFunctionContext.getArgument("y");
const w = eventsFunctionContext.getArgument("width");
const h = eventsFunctionContext.getArgument("height");
const query = eventsFunctionContext.getArgument("query");

let iframe = document.getElementById("gdevelop-html-view");

if (!iframe) {
  iframe = document.createElement("iframe");
  iframe.id = "gdevelop-html-view";
  iframe.style.position = "absolute";
  iframe.style.border = "none";
  document.body.appendChild(iframe);
}

iframe.style.left = x + "px";
iframe.style.top = y + "px";
iframe.style.width = w + "px";
iframe.style.height = h + "px";

// Inject HTML + query system
iframe.srcdoc = `
<body style="margin:0;">

<script>
// Store query string
window.GD_QUERY = "${query.replace(/"/g, '\\"')}";

// Helper to read values
function getQuery(key) {
  const params = new URLSearchParams(window.GD_QUERY);
  return params.get(key);
}
function sendToGame(action){
  window.parent.postMessage(
    {
      type:'gdevelop_event',action:action
      },'*'
    );
  }
</script>
${html}

</body>
`;
};
gdjs.evtsExt__HTMLRenderer__ShowHTML.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__HTMLRenderer__ShowHTML.userFunc0x979cb0(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__HTMLRenderer__ShowHTML.func = function(runtimeScene, html, x, y, width, height, query, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("HTMLRenderer"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("HTMLRenderer"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        eventsFunctionContext._objectArraysMap[objectName].push(object);
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
if (argName === "html") return html;
if (argName === "x") return x;
if (argName === "y") return y;
if (argName === "width") return width;
if (argName === "height") return height;
if (argName === "query") return query;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__HTMLRenderer__ShowHTML.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__HTMLRenderer__ShowHTML.registeredGdjsCallbacks = [];