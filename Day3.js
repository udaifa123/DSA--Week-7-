//_____________________________________Common Setup (Use in all questions)______________________________
class Node{
    constructor(val){
        this.val=val
        this.left=null
        this.right=null
    }
}


let root=new Node(1)
root.left=new Node(2)
root.right=new Node(3)
root.left.left=new Node(4)
root.left.right=new Node(5)






//_____________________________________1. BFS / LEVEL ORDER________________________________
//_____________________❓ Print all nodes level-wise_____________________________________
function levelOrder(root){
    if(!root) return []

    let queue=[root]
    let result=[]

    while(queue.length){
        let node=queue.shift()
        result.push(node.val)

        if(node.left) queue.push(node.left)
        if(node.right) queue.push(node.right)
    }

    return result
}

console.log(levelOrder(root))







//____________________________________LEVEL BY LEVEL OUTPUT__________________________________
function levelWise(root){
    if(!root) return []

    let queue=[root]
    let result=[]

    while(queue.length){
        let size=queue.length
        let level=[]

        for(let i=0;i<size;i++){
            let node=queue.shift()
            level.push(node.val)

            if(node.left) queue.push(node.left)
            if(node.right) queue.push(node.right)
        }

        result.push(level)
    }

    return result
}

console.log(levelWise(root))





//_____________________________________HEIGHT OF TREE (DFS)____________________________
function height(root){
    if(!root) return 0

    return 1+Math.max(height(root.left),height(root.right))
}

console.log(height(root))







//_____________________________________HEIGHT USING BFS________________________________
function heightBFS(root){
    if(!root) return 0

    let queue=[root]
    let h=0

    while(queue.length){
        let size=queue.length

        for(let i=0;i<size;i++){
            let node=queue.shift()

            if(node.left) queue.push(node.left)
            if(node.right) queue.push(node.right)
        }

        h++
    }

    return h
}

console.log(heightBFS(root))








//____________________________________DIAMETER OF TREE__________________________________
function diameter(root){
    let max=0

    function height(node){
        if(!node) return 0

        let left=height(node.left)
        let right=height(node.right)

        max=Math.max(max,left+right)

        return 1+Math.max(left,right)
    }

    height(root)
    return max
}

console.log(diameter(root))









//_________________________________CHECK BALANCED TREE_______________________________
function isBalanced(node){

    function height(node){
        if(!node) return 0

        let left=height(node.left)
        let right=height(node.right)

        if(left === -1 || right === -1) return-1
        if(Math.abs(left-right)>1) return -1

        return -1 + Math.max(left,right)
    }

    return height(root) !== -1
}

console.log(isBalanced(root))






//____________________________________MIN DEPTH___________________________________
function minDepth(root){
    if(!root) return 0

    let queue=[[root,1]]

    while(queue.length){
        let[node,depth]=queue.shift()

        if(!node.left && !node.right){
            return depth
        }

        if(node.left) queue.push([node.left,depth+1])
        if(node.right) queue.push([node.right,depth+1])
    }
}