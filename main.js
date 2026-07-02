const THREE = window.MINDAR.IMAGE.THREE;
import {loadGLTF, loadAudio} from "./libs/loader.js";

document.addEventListener('DOMContentLoaded', () => {
  const start = async() => {

    const mindarThree = new window.MINDAR.IMAGE.MindARThree({
      container: document.body,
      imageTargetSrc: './abc.mind',
      maxTrack: 1,
    });

    const {renderer, scene, camera} = mindarThree;

    // Lighting
    const light = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
    scene.add(light);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(0, 1, 0);
    scene.add(dirLight);

    // ── Load all models ──
    const airplane  = await loadGLTF('./airplane/airplane.glb');
    const ball      = await loadGLTF('./ball/ball.glb');
    const car       = await loadGLTF('./car/car.glb');
    const dog       = await loadGLTF('./dog/dog.glb');
    const elephant  = await loadGLTF('./elephant/elephant.glb');
    const frog = await loadGLTF('./frog/frog.glb');

   // Animation mixer for frog
   let frogMixer = null;

if (frog.animations.length > 0) {
    frogMixer = new THREE.AnimationMixer(frog.scene);

    const action = frogMixer.clipAction(frog.animations[0]);
    action.setLoop(THREE.LoopRepeat);
    action.play();

    console.log("Frog animation loaded!");
} else {
    console.log("No animation found in frog.glb");
}
    const giraffe   = await loadGLTF('./giraffe/giraffe.glb');
    const hawk = await loadGLTF('./hawk/hawk.glb');

// Hawk animation mixer
let hawkMixer = null;

if (hawk.animations.length > 0) {
    hawkMixer = new THREE.AnimationMixer(hawk.scene);

    const action = hawkMixer.clipAction(hawk.animations[0]);
    action.setLoop(THREE.LoopRepeat);
    action.play();

    console.log("Hawk animation loaded!");
} else {
    console.log("No animation found in hawk.glb");
}
    const igloo     = await loadGLTF('./igloo/igloo.glb');
    const jeep      = await loadGLTF('./jeep/jeep.glb');
    const kangaroo  = await loadGLTF('./kangaroo/kangaroo.glb');
    const lamp      = await loadGLTF('./lamp/lamp.glb');
    const monkey    = await loadGLTF('./monkey/monkey.glb');
    const narwhal   = await loadGLTF('./narwhal/narwhal.glb');
    const owl       = await loadGLTF('./owl/owl.glb');
    const panda     = await loadGLTF('./panda/panda.glb');
    const quail     = await loadGLTF('./quail/quail.glb');
    const rainbow   = await loadGLTF('./rainbow/rainbow.glb');
    const ship      = await loadGLTF('./ship/ship.glb');
    const turtle    = await loadGLTF('./turtle/turtle.glb');
    const ufo       = await loadGLTF('./ufo/ufo.glb');
    const volcano   = await loadGLTF('./volcano/volcano.glb');
    const whale     = await loadGLTF('./whale/whale.glb');
    const xylophone = await loadGLTF('./xylophone/xylophone.glb');
    const yacht     = await loadGLTF('./yacht/yacht.glb');
    const zebra     = await loadGLTF('./zebra/zebra.glb');

    // ── Load all audio ──
    const airplaneAudio  = await loadAudio('./sound/airplane.mp3');
    const ballAudio      = await loadAudio('./sound/ball.mp3');
    const carAudio       = await loadAudio('./sound/car.mp3');
    const dogAudio       = await loadAudio('./sound/dog.mp3');
    const elephantAudio  = await loadAudio('./sound/elephant.mp3');
    const frogAudio      = await loadAudio('./sound/frog.mp3');
    const giraffeAudio   = await loadAudio('./sound/giraffe.mp3');
    const hawkAudio      = await loadAudio('./sound/hawk.mp3');
    const iglooAudio     = await loadAudio('./sound/igloo.mp3');
    const jeepAudio      = await loadAudio('./sound/jeep.mp3');
    const kangarooAudio  = await loadAudio('./sound/kangaroo.mp3');
    const lampAudio      = await loadAudio('./sound/lamp.mp3');
    const monkeyAudio    = await loadAudio('./sound/monkey.mp3');
    const narwhalAudio   = await loadAudio('./sound/narwhal.mp3');
    const owlAudio       = await loadAudio('./sound/owl.mp3');
    const pandaAudio     = await loadAudio('./sound/panda.mp3');
    const quailAudio     = await loadAudio('./sound/quail.mp3');
    const rainbowAudio   = await loadAudio('./sound/rainbow.mp3');
    const shipAudio      = await loadAudio('./sound/ship.mp3');
    const turtleAudio    = await loadAudio('./sound/turtle.mp3');
    const ufoAudio       = await loadAudio('./sound/ufo.mp3');
    const volcanoAudio   = await loadAudio('./sound/volcano.mp3');
    const whaleAudio     = await loadAudio('./sound/whale.mp3');
    const xylophoneAudio = await loadAudio('./sound/xylophone.mp3');
    const yachtAudio     = await loadAudio('./sound/yacht.mp3');
    const zebraAudio     = await loadAudio('./sound/zebra.mp3');

    // ── Audio context ──
    const audioContext = new AudioContext();

    // Helper: play audio buffer
    const playAudio = (buffer) => {
      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      source.start(0);
    };

    // Audio buffers are already decoded by THREE.AudioLoader
    const airplaneDecoded  = airplaneAudio;
    const ballDecoded      = ballAudio;
    const carDecoded       = carAudio;
    const dogDecoded       = dogAudio;
    const elephantDecoded  = elephantAudio;
    const frogDecoded      = frogAudio;
    const giraffeDecoded   = giraffeAudio;
    const hawkDecoded      = hawkAudio;
    const iglooDecoded     = iglooAudio;
    const jeepDecoded      = jeepAudio;
    const kangarooDecoded  = kangarooAudio;
    const lampDecoded      = lampAudio;
    const monkeyDecoded    = monkeyAudio;
    const narwhalDecoded   = narwhalAudio;
    const owlDecoded       = owlAudio;
    const pandaDecoded     = pandaAudio;
    const quailDecoded     = quailAudio;
    const rainbowDecoded   = rainbowAudio;
    const shipDecoded      = shipAudio;
    const turtleDecoded    = turtleAudio;
    const ufoDecoded       = ufoAudio;
    const volcanoDecoded   = volcanoAudio;
    const whaleDecoded     = whaleAudio;
    const xylophoneDecoded = xylophoneAudio;
    const yachtDecoded     = yachtAudio;
    const zebraDecoded     = zebraAudio;

    // Helper: setup model on anchor
    const setupModel = (gltf, scale) => {
      gltf.scene.scale.set(scale, scale, scale);
      gltf.scene.position.set(0, 0, 0);
      // Auto-center
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const center = box.getCenter(new THREE.Vector3());
      gltf.scene.position.x = -center.x;
      gltf.scene.position.z = -center.z;
      gltf.scene.position.y = -box.min.y;
      return gltf.scene;
    };

    // ── Setup anchors ──
    // Index matches the order you uploaded images to MindAR compiler
    const anchors = [
    {index:0, model:airplane, audio:airplaneDecoded, scale:0.3, animationType:'spin'},
    {index:1, model:ball, audio:ballDecoded, scale:0.5, animationType:'spin'},
    {index:2, model:car, audio:carDecoded, scale:1.0, animationType:'spin'},
    {index:3, model:dog, audio:dogDecoded, scale:0.08, animationType:'spin'},
    {index:4, model:elephant, audio:elephantDecoded, scale:0.08, animationType:'spin'},
    {index:5, model:frog, audio:frogDecoded, scale:0.08, animationType:'jump'},
    {index:6, model:giraffe, audio:giraffeDecoded, scale:0.08, animationType:'spin'},
    {index:7, model:hawk, audio:hawkDecoded, scale:0.08, animationType:'fly'},
    {index:8, model:igloo, audio:iglooDecoded, scale:0.08, animationType:'spin'},
    {index:9, model:jeep, audio:jeepDecoded, scale:0.04, animationType:'spin'},
    {index:10, model:kangaroo, audio:kangarooDecoded, scale:0.08, animationType:'jump'},
    {index:11, model:lamp, audio:lampDecoded, scale:0.08, animationType:'spin'},
    {index:12, model:monkey, audio:monkeyDecoded, scale:0.08, animationType:'spin'},
    {index:13, model:narwhal, audio:narwhalDecoded, scale:0.08, animationType:'swim'},

    {index:14, model:owl, audio:owlDecoded, scale:0.08, animationType:'fly'},
    {index:15, model:panda, audio:pandaDecoded, scale:0.005, animationType:'spin'},
    {index:16, model:quail, audio:quailDecoded, scale:0.08, animationType:'fly'},
    {index:17, model:rainbow, audio:rainbowDecoded, scale:0.08, animationType:'rainbow'},
    {index:18, model:ship, audio:shipDecoded, scale:0.10, animationType:'float'},
    {index:19, model:turtle, audio:turtleDecoded, scale:0.08, animationType:'walk'},
    {index:20, model:ufo, audio:ufoDecoded, scale:1.0, animationType:'hover'},
    {index:21, model:volcano, audio:volcanoDecoded, scale:0.10, animationType:'shake'},
    {index:22, model:whale, audio:whaleDecoded, scale:0.20, animationType:'swim'},
    {index:23, model:xylophone, audio:xylophoneDecoded, scale:0.20, animationType:'spin'},
    {index:24, model:yacht, audio:yachtDecoded, scale:0.08, animationType:'float'},
    {index:25, model:zebra, audio:zebraDecoded, scale:0.08, animationType:'walk'}
     ];

    const modelScenes = [];

    for (const item of anchors) {
      const modelScene = setupModel(item.model, item.scale);
      const anchor = mindarThree.addAnchor(item.index);
      anchor.group.add(modelScene);
      
      // Store animation data
      modelScene.userData.animationType = item.animationType;
      modelScene.userData.time = 0;
      
      modelScenes.push(modelScene);

      anchor.onTargetFound = () => {
        modelScene.userData.spinning = true;
        playAudio(item.audio);
      };

      anchor.onTargetLost = () => {
        modelScene.userData.spinning = false;
      };
    }

    // ── Start AR ──
    await mindarThree.start();
    
    const clock = new THREE.Clock();
    // ── Render loop ──
   renderer.setAnimationLoop(() => {

    const delta = clock.getDelta();

    if (frogMixer) {
    frogMixer.update(delta);
    }

    if (hawkMixer) {
    hawkMixer.update(delta);
   }

    for (const m of modelScenes) {

        if (!m.userData.spinning) continue;

        m.userData.time += 0.02;

        switch (m.userData.animationType) {

            case "spin":
                m.rotation.y += 0.01;
                break;

            case "fly":
                m.rotation.y += 0.02;
                m.position.y = Math.sin(m.userData.time * 2) * 0.1;
                break;

            case "jump":
                m.position.y = Math.abs(Math.sin(m.userData.time * 3)) * 0.15;
                break;

            case "walk":
                m.position.x = Math.sin(m.userData.time) * 0.08;
                break;

            case "swim":
                m.position.x = Math.sin(m.userData.time) * 0.12;
                m.rotation.z = Math.sin(m.userData.time * 2) * 0.15;
                break;

            case "hover":
                m.position.y = Math.sin(m.userData.time * 3) * 0.12;
                m.rotation.y += 0.03;
                break;

            case "float":
                m.position.y = Math.sin(m.userData.time) * 0.05;
                m.rotation.z = Math.sin(m.userData.time) * 0.05;
                break;

            case "shake":
                m.position.x = Math.sin(m.userData.time * 20) * 0.02;
                break;

            case "rainbow":
                m.rotation.y += 0.01;
                m.rotation.z = Math.sin(m.userData.time) * 0.2;
                break;
        }
    }

    renderer.render(scene, camera);
    });

};

const startButton = document.querySelector("#start-btn");

startButton.addEventListener("click", async () => {

    // Hide the welcome screen
    document.getElementById("start-screen").style.display = "none";

    // Start the AR camera
    await start();

});

});
