import * as THREE from 'three'

const sizes = {
    width: 800,
    height: 600
}

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3 // Move camera back
scene.add(camera)

const canvas = document.querySelector('canvas.webgl')

const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

const axesHelper = new THREE.AxesHelper(2)
scene.add(axesHelper)

const group = new THREE.Group()
group.scale.y = 2
group.rotation.y = 0.2 // rotate objects
scene.add(group)

const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 }) 

const cube1 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    cubeMaterial
)
cube1.position.x = - 1.5
group.add(cube1)

const cube2 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    cubeMaterial
)
cube2.position.x = 0
group.add(cube2)

const cube3 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    cubeMaterial
)
cube3.position.x = 1.5
group.add(cube3)

renderer.render(scene, camera)