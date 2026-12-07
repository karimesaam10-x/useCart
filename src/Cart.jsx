import React from "react";

function Cart({ allData }) {
  return (
    <div>
      {allData.map(function (result) {
        if (result.id > 2) {
          return (
            <div key={result.id}>
              <h2>
                My Name is : {result.firstName} {result.lastName}
              </h2>
              <h2>My Color is : {result.color}</h2>
              <h5>My id is : {result.id} </h5>
              <hr />
            </div>
          );
        }else if(result.id == 1){
            return(
                <div>
                    <h2>Hii</h2>
                </div>
            )
        }else{
            return(
                <div>
                    <h2>Not in Range</h2>
                </div>
            )
        }
      })}
    </div>
  );
}

export default Cart;


// Ternary If
// ===============
// ===============
// ===============
// import React from "react";
// function Cart({ allData }) {
//   return (
//     <div>
//       {allData.map(function (result) {
    
//           return result.id >2 ?(
//             <div key={result.id}>
//               <h2>
//                 My Name is : {result.firstName} {result.lastName}
//               </h2>
//               <h2>My Color is : {result.color}</h2>
//               <h5>My id is : {result.id} </h5>
//               <hr />
//             </div>
//           ):result.id == 1 ?(
//                     <h2>Hii</h2>
//             ):(
//                     <h2>Not in Range</h2>
//                 )
//         }
//       )}
//     </div>
// }

// export default Cart;
