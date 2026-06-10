//______________________________________NODE CLASS__________________________________________
class Node{
    constructor(val){
        this.val=val
        this.left=null
        this.right=null
    }
}


//_______________________________________INSERT FUNCTION_____________________________________
function insertBST(root,val){
    if(!root)  return new Node(val)
    
    if(val < root.val){
        root.left=insertBST(root.left,val)
    }else{
        root.right=insertBST(root.right,val)
    }

    return root
}





//___________________________________SEARCH FUNCTION___________________________________________
function searchBST(root,target){
    if(!root) return false

    if(root.val===target) return true

    if(target<root.val){
        return searchBST(root.left,target)
    }else{
        return searchBST(root.right,target)
    }
}



//____________________________________FIND MIN VALUE_____________________________________________
function findMin(root){
    if(!root) return null

    while(root.left){
        root=root.left
    }
    return root.val
}





//_____________________________________FIND MAX VALUE____________________________________________
function findMax(root){
    if(!root) return null

    while(root.right){
        root=root.right
    }

    return root.val
}



//____________________________________DELETE NODE FUNCTION___________________________________________
function deleteBST(root,key){
    if(!root) return null

    if(key<root.val){
        root.left=deleteBST(root.left,key)
    }
    else if(key>root.val){
        root.right=deleteBST(root.right,key)
    }
    else{

          // Case 1: No child
        if(!root.left && !root.right){
            return null
        }
        
           // Case 2: One child
        if(!root.left) return root.right
        if(!root.right) return root.left


        // Case 3: Two children
        let temp=root.right

        while(temp.left){
            temp=temp.left
        }

        root.val=temp.val
        root.right=deleteBST(root.right,temp.val)
    }

    return root
}




//_____________________________________INORDER TRAVERSAL________________________________________
function inorder(root){
    if(!root) return 

    inorder(root.left)
    console.log(root.val)
    inorder(root.right)
}




//______________________________________FULL TESTING CODE____________________________________________
let root=null

root=insertBST(root,10)
root=insertBST(root,5)
root=insertBST(root,15)
root=insertBST(root,2)
root=insertBST(root,7)
root=insertBST(root,12)
root=insertBST(root,20)

console.log("Search 7:",searchBST(root,7))
console.log("Min:",findMax(root))
console.log("Max:",findMax(root))

console.log("Inorder before delete:")
inorder(root)

root=deleteBST(root,10)

console.log("Inorder after delete 10:")
inorder(root)