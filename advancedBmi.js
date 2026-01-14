function bmiCalculator (weight, height) {
    
    var bmi= weight/(height^2);
    var interpretation;
    console.log(bmi);
    if(bmi<18.5)
        interpretation="You are underweight!"
    elseif(bmi>=18.5&&bmi<=24.9)
        interpretation="You are healthy!"
    else
        interpretation="You are Overweight!"
    return interpretation;
} 
console.log(bmiCalculator(65,1.74));