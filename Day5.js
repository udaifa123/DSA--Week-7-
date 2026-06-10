/////////////////////////////////////////////////////////////////////////////////
class Node{
    constructor(val){
        this.val=val
        this.left=null
        this.right=null
    }
}


//____________________________________INSERT (for building tree)_________________________________________
function insertBST(root,val){
    if(!root) return new Node(val)

        if(val<root.val){
            root.left=insertBST(root.left,val)
        }else{
            root.right=insertBST(root.right,val)
        }

        return root
}



//_________________________________ VALIDATE BST________________________________________
function isValidBST(root,min=-Infinity,max=Infinity){
    if(!root) return true

    if(root.val<=min || root.val>=max){
        return false
    }

    return(
        isValidBST(root.left,min,root.val)&&
        isValidBST(root.right,root.val,max)
    )
}




//____________________________________ KTH SMALLEST___________________________________________
function kthSmallest(root,k){
    let count=0
    let result=null

    function inorder(node){
        if(!node) return

        inorder(node.left)

        count++
        if(count===k){
            result=node.val
            return 
        }

        inorder(node.right)
    }

    inorder(root)
    return result
}





//________________________________ LCA (BST)____________________________________________
function LCA(root,p,q){
    while(root){
        if(p<root.val && q<root.val){
            root=root.left
        }
        else if(p>root.val && q>root.val){
            root=root.right
        }
        else{
            return root.val
        }
    }
}




//_____________________________________ FLOOR_____________________________________________
function floorBST(root,key){
    let floor=-1

    while(root){
        if(root.val===key) return root.val

        if(root.val>key){
            root=root.left
        }else{
            floor=root.val
            root=root.right
        }
    }

    return floor
}



//___________________________________ CEIL______________________________________________
function ceilBST(root,key){
    let ceil=-1

    while(root){
        if(root.val===key) return root.val

        if(root.val<key){
            root=root.right
        }else{
            ceil=root.val
            root=root.left
        }
    }

    return ceil
}




//______________________________________SUCCESSOR________________________________________
function successor(root,key){
    let succ=null

    while(root){
        if(key<root.val){
            succ=root.val
            root=root.left
        }else{
            root=root.right
        }
    }

    return succ
}



//________________________________________PREDECESSOR______________________________________
function predecessor(root,key){
    let pred=null

    while(root){
        if(key>root.val){
            pred=root.val
            root=root.right
        }else{
            root=root.left
        }
    }

    return pred
}




//_____________________________________BUILD TREE________________________________________
let root=null

let values=[10,5,15,2,7,12,,20]
for(let v of values){
    root=insertBST(root,v)
}



//__________________________________TEST OUTPUT__________________________________________
console.log("Valid BST:",isValidBST(root))

console.log("Kth smallest (k=3):",kthSmallest(root,3))

console.log("LCA of 2 and 7:",LCA(root,2,7))

console.log("Floor of 6:",floorBST(root,6))
console.log("Ceil of 6:",ceilBST(root,6))

console.log("Successor of 10:",successor(root,10))
console.log("Predecessor of 10:",predecessor(root,10))