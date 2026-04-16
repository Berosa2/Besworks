gdjs.Ultimate_32Code_32EditorCode = {};
gdjs.Ultimate_32Code_32EditorCode.localVariables = [];
gdjs.Ultimate_32Code_32EditorCode.idToCallbackMap = new Map();
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects3= [];
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects1= [];
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects2= [];
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects3= [];


gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDiconObjects1Objects = Hashtable.newFrom({"icon": gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1});
gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDName_95959595ContentObjects1Objects = Hashtable.newFrom({"Name_Content": gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects1});
gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDiconObjects2Objects = Hashtable.newFrom({"icon": gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2});
gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDName_95959595ContentObjects2Objects = Hashtable.newFrom({"Name_Content": gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects2});
gdjs.Ultimate_32Code_32EditorCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() < gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getScene().getVariables().getFromIndex(2)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()).getChild("VinculadoID").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()).getChild("PastaID").getAsNumber());
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Content"), gdjs.Ultimate_32Code_32EditorCode.GDContentObjects2);
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects2.length = 0;

gdjs.copyArray(gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1, gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDiconObjects2Objects, runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() + 32, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), "");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDName_95959595ContentObjects2Objects, runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() + 70 + 32, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() + 34, "");
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2[i].getBehavior("Animation").setAnimationName(runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber()).getChild("type").getAsString());
}
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2[i].returnVariable(gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2[i].getVariables().getFromIndex(0)).setNumber(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber());
}
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects2.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects2[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber()).getChild("Name").getAsString() + " - " + runtimeScene.getScene().getVariables().getFromIndex(3).getAsString());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(5).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).add(64);
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2[i].getBehavior("Resizable").setSize(64, 64);
}
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDContentObjects2.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDContentObjects2[i].getBehavior("Text").setText("founs");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() < gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getScene().getVariables().getFromIndex(2)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()).getChild("VinculadoID").getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()).getChild("PastaID").getAsNumber());
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).add(1);
}
}

}


};gdjs.Ultimate_32Code_32EditorCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() < gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getScene().getVariables().getFromIndex(2)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber()).getChild("VinculadoID").getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects1.length = 0;

gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDiconObjects1Objects, runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), "");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Ultimate_32Code_32EditorCode.mapOfGDgdjs_9546Ultimate_959532Code_959532EditorCode_9546GDName_95959595ContentObjects1Objects, runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() + 70, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() + 34, "");
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].getBehavior("Animation").setAnimationName(runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber()).getChild("type").getAsString());
}
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].returnVariable(gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].getVariables().getFromIndex(0)).setNumber(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber());
}
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects1.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber()).getChild("Name").getAsString() + " - " + runtimeScene.getScene().getVariables().getFromIndex(3).getAsString());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).add(64);
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].getBehavior("Resizable").setSize(64, 64);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() < gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getScene().getVariables().getFromIndex(2)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getChild(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber()).getChild("VinculadoID").getAsNumber() != 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("icon"), gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length;i<l;++i) {
    if ( gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[k] = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i];
        ++k;
    }
}
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length;i<l;++i) {
    if ( gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].getBehavior("Animation").getAnimationName() != "Folder" ) {
        isConditionTrue_0 = true;
        gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[k] = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i];
        ++k;
    }
}
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Content"), gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1);
/* Reuse gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber((( gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length === 0 ) ? 0 :gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[0].getPointY("")) + 64);
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(2).getChild(((gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[0].getVariables()).getFromIndex(0).getAsNumber()).getChild("data").getAsString());
}
}
{for(var i = 0, len = gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1.length ;i < len;++i) {
    gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1[i].setReadOnly(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("icon"), gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length;i<l;++i) {
    if ( gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[k] = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i];
        ++k;
    }
}
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length;i<l;++i) {
    if ( gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i].getBehavior("Animation").getAnimationName() == "Folder" ) {
        isConditionTrue_0 = true;
        gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[k] = gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[i];
        ++k;
    }
}
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(((gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1[0].getVariables()).getFromIndex(0).getAsNumber());
}

{ //Subevents
gdjs.Ultimate_32Code_32EditorCode.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.Ultimate_32Code_32EditorCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects3.length = 0;

gdjs.Ultimate_32Code_32EditorCode.eventsList1(runtimeScene);
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDLogoObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDName_9595ContentObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDContentObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDbuttonObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDiconsObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDsub_9595iconObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDAreaObjects3.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects1.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects2.length = 0;
gdjs.Ultimate_32Code_32EditorCode.GDTextoObjects3.length = 0;


return;

}

gdjs['Ultimate_32Code_32EditorCode'] = gdjs.Ultimate_32Code_32EditorCode;
