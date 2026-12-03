//start stop step
for (let number=0; number<=1; number+=1){
    console.log(number);
    console.log('kings');
}
//quizion one
for (let number=0; number<=100; number+=1){
    console.log(number);
console.log('⚡ Bolt power pulse!');
}
for (let lane=5; lane<=10; lane++){
    console.log ("🏊 Splash! Swimmer diving into lane " + lane);
}
for (let number=0; number<=10; number+=1){
    console.log(number);
    console.log('hello');
    continue;//this will skip the rest of the code in the loop and go to the next iteration

    console.log('kings');
}
for (let number=0; number<=10; number+=1){
    console.log(number);
    console.log('buying');
    break;//this will stop the loop and exit it completely
    console.log('kings');
}
for (let can=1; can<=20; can+=1){
    if (can === 13){
        continue;
    }
    if (can === 18){
        
        console.log('you found the Rainbow Gold!');
        break
    }
    console.log('can number: ' + can);
}