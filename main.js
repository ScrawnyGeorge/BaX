const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const light = new THREE.AmbientLight(0xffffff, 1);
scene.add(light);
const floor = new THREE.Mesh(new THREE.BoxGeometry(20,0.1,20), new THREE.MeshBasicMaterial({color:0x808080}));
scene.add(floor);
const shelf = new THREE.Mesh(new THREE.BoxGeometry(2,1,0.5), new THREE.MeshBasicMaterial({color:0x8B4513}));
shelf.position.set(-5,0.5,0);
scene.add(shelf);
const book = new THREE.Mesh(new THREE.BoxGeometry(0.4,0.8,0.1), new THREE.MeshBasicMaterial({color:0xff0000}));
book.position.set(-5,0.9,0);
scene.add(book);
book.userData.url = "https://www.example.com";
const tv = new THREE.Mesh(new THREE.BoxGeometry(3,2,0.1), new THREE.MeshBasicMaterial({color:0x000000}));
tv.position.set(0,1, -5);
scene.add(tv);
const robot = new THREE.Mesh(new THREE.BoxGeometry(0.5,1,0.5), new THREE.MeshBasicMaterial({color:0x00ff00}));
robot.position.set(3,0.5,0);
scene.add(robot);
camera.position.set(0,2,10);
camera.lookAt(0,1,0);
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
function onMouseClick(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 -1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 +1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects([book, robot]);
    intersects.forEach(obj => {
        if(obj.object.userData.url){
            window.open(obj.object.userData.url,"_blank");
        } else if(obj.object === robot){
            document.getElementById("chat").style.display = "block";
        }
    });
}
window.addEventListener('click', onMouseClick, false);
function sendChat(){
    const input = document.getElementById("chatInput").value;
    document.getElementById("chatOutput").innerHTML += "<div>Ty: "+input+"</div>";
    document.getElementById("chatOutput").innerHTML += "<div>Robot: "+input.split("").reverse().join("")+"</div>";
    document.getElementById("chatInput").value = "";
}
const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
audio.loop = true;
audio.play();
function animate(){
    requestAnimationFrame(animate);
    renderer.render(scene,camera);
}
animate();
window.addEventListener('resize', ()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
