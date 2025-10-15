import * as THREE from 'three'
import gsap from 'gsap'


const canvas = document.querySelector('canvas.webgl')

const scene = new THREE.Scene()


const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)


// --- Setup: Sizes, Camera, Renderer ---

const sizes = {
    width: 800,
    height: 600
}



const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3 // Move camera back (as per setup)
scene.add(camera)


const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)



gsap.to(mesh.position, { 
    duration: 1, 
    delay: 1, 
    x: 2, 
   
    onComplete: () => {
        gsap.to(mesh.position, { 
            duration: 1, 
            x: 0 // Target the original center position
        })
    }
})

const clock = new THREE.Clock() 

const tick = () => {
     const elapsedTime = clock.getElapsedTime() 

     mesh.rotation.y = elapsedTime  // Manual rotation update 
     mesh.rotation.y += 0.01        // Simple rotation 

    renderer.render(scene, camera)

    window.requestAnimationFrame(tick)
}

tick()