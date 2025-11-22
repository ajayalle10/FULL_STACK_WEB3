
//Synchronous
// 1. Put popcorn in microwave  -> Promise
// 2. Wait for popcorm to finish
// 3. Pour drinks for everyone

//Asynchronous
//1. Put popcorn in the microwave
//2. Pour drinks for everyone
//3. Wait for the popcorn to finish

// A promise can be Pending or Fulfilled or Rejected


//Setup movie night 

//cook popcorn
//pour drinks
//start movie
async function setupMovieNight(){
    //When we have a function with keyword async, we can actually use the await keyword.

    // the function without await start executing only after the functions which has await keyword finishes execution.
    // it means that the function thats being called in promise based, and we don't want to move on to the next step until that function has completed.
    await cookPopcorn()
    await pourDrinks()
    startMovie()

    //deploy a contract ?  Wait for it to be deployed


}


function cookPopcorn(){

}


async function main(){

console.log("Hello World!!");
//deploy a contract ?  Wait for it to be deployed
//contract.deploy -> wouldnot wait for it to finish
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });