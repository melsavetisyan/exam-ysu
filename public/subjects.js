import biologyAnswers from './biology.json';
import mathAnswers from './math.json'
import historyAnswers from './history.json'

const subjects = {
    math: {
        name: "Մաթեմատիկա",
        sbj: mathAnswers
    },
    history:{
        name: "Պատմություն",
        sbj: historyAnswers
    },
    biology:{
        name:"Կենսաբանություն",
        sbj: biologyAnswers
    }
}

export default subjects