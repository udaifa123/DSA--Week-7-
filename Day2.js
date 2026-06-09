//____________________________________Setup (Use this tree in all questions)_____________________________
class Node{
    constructor(val){
        this.val=val;
        this.left=null;
        this.right=null;
    }
}

let root=new Node(1)
root.left=new Node(2)
root.right=new Node(3)
root.left.left=new Node(4)
root.left.right=new Node(5)







//______________________________________. PREORDER (Root → Left → Right)______________________________
function preorder(root){
    if(!root) return 

    console.log(root.val)
    preorder(root.left)
    preorder(root.right)
}

preorder(root)







//_____________________________________INORDER (Left → Root → Right)_______________________________________
function inorder(root){
    if(!root) return 

    inorder(root.left)
    console.log(root.val)
    inorder(root.right)
}

inorder(root)






//__________________________________________. POSTORDER (Left → Right → Root)______________________________
function postorder(root){
    if(!root) return

    postorder(root.left)
    postorder(root.right)
    console.log(root.val)
}

postorder(root)







//______________________________________RETURN ARRAY________________________________________
function inorderArray(root){
    let result=[]

    function dfs(node){
        if(!node) return
        dfs(node.left)
        result.push(node.val)
        dfs(node.right)
    }

    dfs(root)
    return result
}

console.log(inorderArray(root))







//_______________________________________ITERATIVE PREORDER (STACK)_______________________________
function preorderIterative(root){
    if(!root) return []

    let stack=[root]
    let result=[]

    while(stack.length){
        let node=stack.pop()
        result.push(node.val)

        if(node.right) stack.push(node.right)
        if(node.left) stack.push(node.left)
    }

    return result
}

console.log(preorderIterative(root))






//_________________________________COUNT NODES_____________________________________
function countNodes(root){
    if(!root) return 0

    return 1+countNodes(root.left)+countNodes(root.right)
}

console.log(countNodes(root))





//__________________________________SUM OF NODES__________________________________________
function sumNodes(root){
    if(!root) return 0

    return root.val+sumNodes(root.left)+sumNodes(root.right)
}

console.log(sumNodes(root))






//_________________________________________FIND MAX VALUE_______________________________________
function findMax(root){
    if(!root) return -Infinity

    return Math.max(
        root.val,
        findMax(root.left),
        findMax(root.right)
    )
}

console.log(findMax(root))






//_______________________________________SEARCH VALUE (DFS)______________________________
function search(root,target){
    if(!root) return false

    if(root.val === target)  return true

    return search(root.left,target) || search(root.right,target)
}

console.log(search(root,5))







//_________________________________Height of tree_______________________________
function height(root){
    if(!root) return 0

    return 1+Math.max(height(root.left),height(root.right))
}

console.log(height(root))