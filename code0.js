gdjs.Cena_32sem_32t_237tuloCode = {};
gdjs.Cena_32sem_32t_237tuloCode.localVariables = [];
gdjs.Cena_32sem_32t_237tuloCode.idToCallbackMap = new Map();
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects3= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects3= [];


gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbuttonObjects1Objects = Hashtable.newFrom({"button": gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbuttonObjects1Objects = Hashtable.newFrom({"button": gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbuttonObjects1Objects = Hashtable.newFrom({"button": gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1});
gdjs.Cena_32sem_32t_237tuloCode.asyncCallback13384156 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Cena_32sem_32t_237tuloCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("mouse"), gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects2);

{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects2.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects2[i].getBehavior("Animation").setAnimationName("hover");
}
}
gdjs.Cena_32sem_32t_237tuloCode.localVariables.length = 0;
}
gdjs.Cena_32sem_32t_237tuloCode.idToCallbackMap.set(13384156, gdjs.Cena_32sem_32t_237tuloCode.asyncCallback13384156);
gdjs.Cena_32sem_32t_237tuloCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Cena_32sem_32t_237tuloCode.localVariables);
for (const obj of gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1) asyncObjectsList.addObject("mouse", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Cena_32sem_32t_237tuloCode.asyncCallback13384156(runtimeScene, asyncObjectsList)), 13384156, asyncObjectsList);
}
}

}


};gdjs.Cena_32sem_32t_237tuloCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.camera.layerIsVisible(runtimeScene, "internet"));
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.showLayer(runtimeScene, "internet");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.camera.layerIsVisible(runtimeScene, "internet");
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "internet");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


};gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpopupObjects2Objects = Hashtable.newFrom({"popup": gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2});
gdjs.Cena_32sem_32t_237tuloCode.eventsList2 = function(runtimeScene, asyncObjectsList) {

{

gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2[i].getBehavior("Text").getText() == "youareaidiot.org" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2[k] = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2[i];
        ++k;
    }
}
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2 */
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2[i].setPosition(gdjs.random(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene)),gdjs.random(gdjs.evtTools.window.getGameResolutionHeight(runtimeScene)));
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpopupObjects2Objects, gdjs.random(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene)), gdjs.random(gdjs.evtTools.window.getGameResolutionHeight(runtimeScene)), "");
}
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2[i].getBehavior("Resizable").setSize(319, 128);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).mul(0.999);
}
}

}


};gdjs.Cena_32sem_32t_237tuloCode.asyncCallback13397292 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Cena_32sem_32t_237tuloCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("popup"), gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2);

{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Cena_32sem_32t_237tuloCode.eventsList2(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Cena_32sem_32t_237tuloCode.localVariables.length = 0;
}
gdjs.Cena_32sem_32t_237tuloCode.idToCallbackMap.set(13397292, gdjs.Cena_32sem_32t_237tuloCode.asyncCallback13397292);
gdjs.Cena_32sem_32t_237tuloCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Cena_32sem_32t_237tuloCode.localVariables);
for (const obj of gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1) asyncObjectsList.addObject("popup", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.Cena_32sem_32t_237tuloCode.asyncCallback13397292(runtimeScene, asyncObjectsList)), 13397292, asyncObjectsList);
}
}

}


};gdjs.Cena_32sem_32t_237tuloCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbuttonObjects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mouse"), gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1[i].getBehavior("Animation").setAnimationName("normal");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbuttonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mouse"), gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1[i].getBehavior("Animation").setAnimationName("hover");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbuttonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mouse"), gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1[i].getBehavior("Animation").setAnimationName("normal");
}
}

{ //Subevents
gdjs.Cena_32sem_32t_237tuloCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Area"), gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
gdjs.copyArray(runtimeScene.getObjects("Texto"), gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Topdown"), gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1);
gdjs.copyArray(runtimeScene.getObjects("icons"), gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1);
gdjs.copyArray(runtimeScene.getObjects("internet_title"), gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects1);
gdjs.copyArray(runtimeScene.getObjects("sub_icon"), gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects1);
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects1[i].setCenterPositionInScene((( gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1[0].getPointX("Text")) - 100,(( gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1[0].getPointY("Text")));
}
}
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].setCenterPositionInScene((( gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1[0].getPointX("Input")),(( gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1[0].getPointY("Input")));
}
}
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1[i].setCenterPositionInScene((( gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1[0].getPointX("Grafico")),(( gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1[0].getPointY("Grafico")));
}
}
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects1[i].setCenterPositionInScene((( gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1[0].getPointX("Icon")),(( gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1[0].getPointY("Icon")));
}
}
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects1[i].setCenterPositionInScene((( gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1[0].getPointX("Text")) + 130,(( gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1.length === 0 ) ? 0 :gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1[0].getPointY("Text")));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1[k] = gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1[i];
        ++k;
    }
}
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(false);
}

{ //Subevents
gdjs.Cena_32sem_32t_237tuloCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.camera.layerIsVisible(runtimeScene, "internet");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13390388);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].getBehavior("Text").setText("you");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].getBehavior("Text").setText("youare");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].getBehavior("Text").setText("youarea");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].getBehavior("Text").setText("youareaidi");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].getBehavior("Text").setText("youareaidiot");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].getBehavior("Text").setText("youareaidiot.o");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 7);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Search"), gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1[i].getBehavior("Text").setText("youareaidiot.org");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13396644);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Area"), gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1[i].setPosition(676,311);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__RepeatEveryXSeconds__Repeat.func(runtimeScene, "Popup", runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber(), null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("popup"), gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Cena_32sem_32t_237tuloCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("popup"), gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1[k] = gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1[i];
        ++k;
    }
}
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1 */
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};

gdjs.Cena_32sem_32t_237tuloCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects3.length = 0;

gdjs.Cena_32sem_32t_237tuloCode.eventsList4(runtimeScene);
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmouseObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbutton_9595labelObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDMenuObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTopdownObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDinternet_9595titleObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpopupObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDSearchObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTask_9595manegerObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbuttonObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDiconsObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDsub_9595iconObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDAreaObjects3.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDTextoObjects3.length = 0;


return;

}

gdjs['Cena_32sem_32t_237tuloCode'] = gdjs.Cena_32sem_32t_237tuloCode;
