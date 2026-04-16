gdjs.DemoCode = {};
gdjs.DemoCode.localVariables = [];
gdjs.DemoCode.idToCallbackMap = new Map();
gdjs.DemoCode.GDTitleObjects1= [];
gdjs.DemoCode.GDTitleObjects2= [];
gdjs.DemoCode.GDDescriptionObjects1= [];
gdjs.DemoCode.GDDescriptionObjects2= [];
gdjs.DemoCode.GDimageObjects1= [];
gdjs.DemoCode.GDimageObjects2= [];
gdjs.DemoCode.GDContentObjects1= [];
gdjs.DemoCode.GDContentObjects2= [];
gdjs.DemoCode.GDTypeObjects1= [];
gdjs.DemoCode.GDTypeObjects2= [];
gdjs.DemoCode.GDbuttonObjects1= [];
gdjs.DemoCode.GDbuttonObjects2= [];
gdjs.DemoCode.GDiconsObjects1= [];
gdjs.DemoCode.GDiconsObjects2= [];
gdjs.DemoCode.GDsub_9595iconObjects1= [];
gdjs.DemoCode.GDsub_9595iconObjects2= [];
gdjs.DemoCode.GDAreaObjects1= [];
gdjs.DemoCode.GDAreaObjects2= [];
gdjs.DemoCode.GDTextoObjects1= [];
gdjs.DemoCode.GDTextoObjects2= [];


gdjs.DemoCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.network.jsonToVariableStructure(runtimeScene.getScene().getVariables().getFromIndex(0).getAsString(), runtimeScene.getScene().getVariables().getFromIndex(1));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Content"), gdjs.DemoCode.GDContentObjects1);
gdjs.copyArray(runtimeScene.getObjects("Description"), gdjs.DemoCode.GDDescriptionObjects1);
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.DemoCode.GDTitleObjects1);
gdjs.copyArray(runtimeScene.getObjects("Type"), gdjs.DemoCode.GDTypeObjects1);
{for(var i = 0, len = gdjs.DemoCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.DemoCode.GDTitleObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("response").getChild("data").getChild("title").getAsString());
}
}
{for(var i = 0, len = gdjs.DemoCode.GDContentObjects1.length ;i < len;++i) {
    gdjs.DemoCode.GDContentObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("response").getChild("data").getChild("hints").getChild("item").getChild("text").getAsString());
}
}
{for(var i = 0, len = gdjs.DemoCode.GDDescriptionObjects1.length ;i < len;++i) {
    gdjs.DemoCode.GDDescriptionObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("response").getChild("data").getChild("hints").getChild("item").getChild("title").getAsString());
}
}
{for(var i = 0, len = gdjs.DemoCode.GDTypeObjects1.length ;i < len;++i) {
    gdjs.DemoCode.GDTypeObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(1).getChild("response").getChild("data").getChild("type").getAsString());
}
}
{gdjs.evtsExt__LoadImageFromURL__LoadURLIntoImageResource.func(runtimeScene, "https://learn.alg.academy/" + runtimeScene.getScene().getVariables().getFromIndex(1).getChild("response").getChild("data").getChild("hints").getChild("item").getChild("url").getAsString(), "Image", null);
}
}

}


};

gdjs.DemoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.DemoCode.GDTitleObjects1.length = 0;
gdjs.DemoCode.GDTitleObjects2.length = 0;
gdjs.DemoCode.GDDescriptionObjects1.length = 0;
gdjs.DemoCode.GDDescriptionObjects2.length = 0;
gdjs.DemoCode.GDimageObjects1.length = 0;
gdjs.DemoCode.GDimageObjects2.length = 0;
gdjs.DemoCode.GDContentObjects1.length = 0;
gdjs.DemoCode.GDContentObjects2.length = 0;
gdjs.DemoCode.GDTypeObjects1.length = 0;
gdjs.DemoCode.GDTypeObjects2.length = 0;
gdjs.DemoCode.GDbuttonObjects1.length = 0;
gdjs.DemoCode.GDbuttonObjects2.length = 0;
gdjs.DemoCode.GDiconsObjects1.length = 0;
gdjs.DemoCode.GDiconsObjects2.length = 0;
gdjs.DemoCode.GDsub_9595iconObjects1.length = 0;
gdjs.DemoCode.GDsub_9595iconObjects2.length = 0;
gdjs.DemoCode.GDAreaObjects1.length = 0;
gdjs.DemoCode.GDAreaObjects2.length = 0;
gdjs.DemoCode.GDTextoObjects1.length = 0;
gdjs.DemoCode.GDTextoObjects2.length = 0;

gdjs.DemoCode.eventsList0(runtimeScene);
gdjs.DemoCode.GDTitleObjects1.length = 0;
gdjs.DemoCode.GDTitleObjects2.length = 0;
gdjs.DemoCode.GDDescriptionObjects1.length = 0;
gdjs.DemoCode.GDDescriptionObjects2.length = 0;
gdjs.DemoCode.GDimageObjects1.length = 0;
gdjs.DemoCode.GDimageObjects2.length = 0;
gdjs.DemoCode.GDContentObjects1.length = 0;
gdjs.DemoCode.GDContentObjects2.length = 0;
gdjs.DemoCode.GDTypeObjects1.length = 0;
gdjs.DemoCode.GDTypeObjects2.length = 0;
gdjs.DemoCode.GDbuttonObjects1.length = 0;
gdjs.DemoCode.GDbuttonObjects2.length = 0;
gdjs.DemoCode.GDiconsObjects1.length = 0;
gdjs.DemoCode.GDiconsObjects2.length = 0;
gdjs.DemoCode.GDsub_9595iconObjects1.length = 0;
gdjs.DemoCode.GDsub_9595iconObjects2.length = 0;
gdjs.DemoCode.GDAreaObjects1.length = 0;
gdjs.DemoCode.GDAreaObjects2.length = 0;
gdjs.DemoCode.GDTextoObjects1.length = 0;
gdjs.DemoCode.GDTextoObjects2.length = 0;


return;

}

gdjs['DemoCode'] = gdjs.DemoCode;
