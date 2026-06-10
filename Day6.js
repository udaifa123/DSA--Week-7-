//_____________________________________BUILD CATEGORY TREE_____________________________
class Node{
    constructor(name){
        this.name=name
        this.children=[]
    }
}

let root=new Node("Electronics")

let mobile=new Node("Mobiles")
let laptop=new Node("Laptops")

root.children.push(mobile)
root.children.push(laptop)

mobile.children.push(new Node("isPhone"))
mobile.children.push(new Node("Samsung"))

console.log(root)






//_____________________________FOLDER EXPLORER (TREE SEARCH)_____________________________
function searchTree(node,target){
    if(node.name===target) return true

    for(let child of node.children){
        if(searchTree(child,target)){
            return true
        }
    }

    return false
}
console.log(searchTree(root,"Samsung"))




//____________________________________COMMENT THREAD (COUNT TOTAL COMMENTS)________________________________
function countNodes(node){
    if(!node) return 0

    let count=1

    for(let child of node.children){
        count+=countNodes(child)
    }

    return count
}
console.log(countNodes(root))




//______________________________________TREE BFS (LEVEL ORDER)_______________________________________
function levelOrder(root){
    let queue=[root]
    let result=[]

    while(queue.length){
        let node=queue.shift()
        result.push(node.name)

        for(let child of node.children){
            queue.push(child)
        }
    }

    return result
}
console.log(levelOrder(root))






//_________________________________________BST PROBLEM 1 — SEARCH___________________________________
function searchBST(root,val){
    if(!root) return false

    if(root.val===val) return true

    if(val<root.val){
        return searchBST(root.left,val)
    }else{
        return searchBST(root.right,val)
    }
}





//_______________________________________________BST PROBLEM 2 — KTH SMALLEST________________________________
function kthSmallest(root,k){
    let count=0
    let ans=null

    function inorder(node){
        if(!node) return 

        inorder(node.left)

        count++
        if(count===k){
            ans=node.val
            return
        }

        inorder(node.right)
    }

    inorder(root)
    return ans
}