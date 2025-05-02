function sort(str){
    return str.split('').sort().join('')
}

export default function rate(answers, option, subject) {
    console.log(answers);
    console.log(subject);
    console.log(option);
    
    let rateNow = 0;  
    for (const idx in answers) {
        const question = subject[idx];
        const userAnswer = answers[idx];

        if (question.type === 'bucket') {
            let valueNow = 0;
            const correctValues = question.value;

            for (const key in userAnswer) {
                const myAnswer = userAnswer[key];
                if (myAnswer === "Չ") continue;

                const correct = correctValues[key].value[`option_${option}`];
                valueNow += (myAnswer === correct) ? 0.25 : -0.25;
            }

            if (valueNow > 0) {
                rateNow += valueNow;
            }

        } else {
            const correct = question.value?.[`option_${option}`];          

            if(subject[idx].type === 'set'){
                if (sort(String(userAnswer)) === sort(String(correct))) 
                    rateNow += 0.25;
                continue;
            }

            if(subject[idx].type === 'short' || subject[idx].type === 'select'){
                if (userAnswer === correct)
                    rateNow += 0.25;
                continue;
            }
        }
    }
    return rateNow
}