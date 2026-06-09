//_____________________________________Count Total Nodes_______________________________
// class Node{
//     constructor(value){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }

// let root=new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)
// root.left.left=new Node(4)
// root.left.right=new Node(5)


// function countNodes(node){
//     if(node === null) return 0;
//     return 1+countNodes(node.left)+countNodes(node.right)
// }

// console.log(countNodes(root))






//__________________________________Count Leaf Nodes__________________________________
// class Node{
//     constructor(value){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }

// let root =new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)
// root.left.left=new Node(4)
// root.left.right=new Node(5)


// function countLeaf(node){
//     if(node === null) return 0

//     if(node.left === null && node.right === null){
//         return 1
//     }

//     return countLeaf(node.left) + countLeaf(node.right)
// }

// console.log(countLeaf(root))






//___________________________Height of Tree_________________________________
// class Node{
//     constructor(value){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }


// let root=new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)
// root.left.left=new Node(4)
// root.left.right=new Node(5)

// function height(node){
//     if(node === null) return -1

//     let left=height(node.left)
//     let right=height(node.right)

//     return Math.max(left,right)+1
// }

// console.log(height(root))







//____________________________________Search Value_______________________________
// class Node{
//     constructor(){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }

// let root=new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)
// root.left.left=new Node(4)
// root.left.right=new Node(5)

// function search(node,value){
//     if(node === null) return false

//     if(node.value === value) return true

//     return search(node.left,value) || search(node.right,value)
// }

// console.log(search(root,5))
// console.log(search(root,10))






//_____________________________Sum of Nodes________________________________________
// class Node{
//     constructor(value){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }

// let root=new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)
// root.left.left=new Node(4)
// root.left.right=new Node(5)

// function sum(node){
//    if(node===null) return 0;

//    return node.value+sum(node.left)+sum(node.right)
// }

// console.log(sum(root))







//___________________________________Find Maximum Value_________________________________
// class Node{
//     constructor(value){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }


// let root=new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)
// root.left.left=new Node(4)
// root.left.right=new Node(5)


// function findMax(node){
//     if(node===null) return -Infinity;

//     return Math.max(
//         node.value,
//         findMax(node.left),
//         findMax(node.right)
//     )
// }

// console.log(findMax(root))






//_________________________________Print Leaf Nodes_________________________________
// class Node{
//     constructor(value){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }

// let root=new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)
// root.left.left=new Node(4)
// root.left.right=new Node(5)

// function printLeaf(node){
//     if(node===null) return

//     if(node.left === null && node.right === null){
//         console.log(node.value)
//     }

//     printLeaf(node.left)
//     printLeaf(node.right)
// }

// printLeaf(root)








//____________________________________Mirror Tree_____________________________________
// class Node{
//     constructor(value){
//         this.value=value;
//         this.left=null;
//         this.right=null;
//     }
// }

// let root=new Node(1)
// root.left=new Node(2)
// root.right=new Node(3)

// function mirror(node){
//     if(node===null) return

//     let temp=node.left
//     node.left=node.right
//     node.right=temp

//     mirror(node.left)
//     mirror(node.right)
// }

// mirror(root)
// console.log(root.left.value)





//________________________________1. Create & Draw Binary Tree______________________________
class Node{
    constructor(val){
        this.val=val;
        this.left=null;
        this.right=null;
    }
}

let root=new Node(10)
root.left=new Node(5)
root.right=new Node(15)
root.left.left=new Node(2)
root.left.right=new Node(7)

console.log(root)







//_____________________________________Identify,Root,Parent,Leaf___________________________________
function identify(root){
    if(!root) return 

    console.log("Root:",root.val)

    function dfs(node){
        if(!node) return 

        if(node.left || node.right){
            console.log("Parent:",node.val)
        }

        if(!node.left && !node.right){
            console.log("Leaf:",node.val)
        }

        dfs(node.left)
        dfs(node.right)
    }

    dfs(root)
}

identify(root)





//_______________________________________Find Height of Tree__________________________
function height(root){
    if(root === null) return 0

    return 1+Math.max(height(root.left),height(root.right))
}

console.log(height(root))







//__________________________________Count Total Nodes_____________________________
function countNodes(root){
    if(!root) return 0

    return 1+countNodes(root.left)+countNodes(root.right)
}

console.log(countNodes(root))







//____________________________________Count Leaf Nodes____________________________________
function countLeaves(root){
    if(!root) return 0

    if(!root.left && !root.right){
        return 1
    }

    return countLeaves(root.left)+countLeaves(root.right)
}

console.log(countLeaves(root))







//____________________________________Find Level of a Node____________________________________
function findLevel(root,target,level=0){
    if(!root) return -1

    if(root.val === target) return level

    let left=findLevel(root.left,target,level+1)
    if(left !== -1) return left

    return findLevel(root.right,target,level+1)
}

console.log(findLevel(root,7))






//_________________________________Search Element Tree________________________________
function search(root,target){
    if(!root) return false

    if(root.val === target) return true

    return search(root.left,target) || search(root.right,target)
}

console.log(search(root,15))