import * as THREE from 'three'
import gsap from 'gsap'

import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'




const canvas = document.querySelector('canvas.webgl')
const scene = new THREE.Scene()



const group = new THREE.Group()
scene.add(group)

const geometry = new THREE.BoxGeometry(1, 1, 1)

// Block 1 (Red)
const material1 = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh1 = new THREE.Mesh(geometry, material1)
mesh1.position.x = -2 
group.add(mesh1)


const material2 = new THREE.MeshBasicMaterial({ color: 0x00ff00 })
const mesh2 = new THREE.Mesh(geometry, material2)
group.add(mesh2)


const material3 = new THREE.MeshBasicMaterial({ color: 0x0000ff })
const mesh3 = new THREE.Mesh(geometry, material3)
mesh3.position.x = 2 
group.add(mesh3)




const sizes = {
    width: 800,
    height: 600
}

const camera = new THREE.PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 5 
scene.add(camera)




const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)


const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true 





gsap.to(group.position, { 
    duration: 2, 
    delay: 1, 
    x: 1.5, 
    ease: "power2.inOut",
    onComplete: () => {
        gsap.to(group.position, { 
            duration: 2, 
            x: 0, 
            ease: "power2.inOut"
        })
    }
})


const clock = new THREE.Clock() 

const tick = () => {
    const elapsedTime = clock.getElapsedTime() 


    mesh1.rotation.y = elapsedTime * 0.5 
    mesh2.rotation.x = elapsedTime * 0.75 
    mesh3.rotation.z = elapsedTime * 1.0 
    

    controls.update()


    renderer.render(scene, camera)

    window.requestAnimationFrame(tick)
}

tick()