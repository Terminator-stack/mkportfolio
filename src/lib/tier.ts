/**
 * Runs before the first paint and marks computers that cannot afford the camera effects of the 3D scenes:
 * few processor cores, little memory, data saver, a touch screen, or a graphics chip built into the processor.
 * They run the same live scenes without those effects, and scroll natively. The answer is remembered, so the graphics check runs once per visitor.
 * To try either version by hand, set `tier` in localStorage to "lite" or "full".
 */
export const TIER_SCRIPT = `(function(){try{
var d=document.documentElement,n=navigator,s=localStorage,t=s.getItem("tier");
if(t!=="lite"&&t!=="full"){
t=n.hardwareConcurrency<=4||n.deviceMemory<=4||(n.connection&&n.connection.saveData)||matchMedia("(pointer: coarse)").matches?"lite":"";
if(!t){var g=document.createElement("canvas").getContext("webgl2");
if(g){var e=g.getExtension("WEBGL_debug_renderer_info"),r=String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER));
t=/intel|swiftshader|llvmpipe|software|basic render|radeon\\(tm\\) graphics|vega/i.test(r)?"lite":"full";
var x=g.getExtension("WEBGL_lose_context");x&&x.loseContext()}else t="full"}
s.setItem("tier",t)}
if(t==="lite")d.dataset.lite=""
}catch(e){if(navigator.hardwareConcurrency<=4)document.documentElement.dataset.lite=""}})()`;
