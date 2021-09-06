const Interaction = require("../components/seed/interaction.model");

findInteraction = async (medications) => {
    medications = medications.map(element => { return element.drug.brand_name })
    let interactions = [];

    for (let i = 0; i < medications.length; i++) {
        for (let j = 0; j < medications.length; j++) {
            let interaction = await Interaction.findOne({
                // $or: [
                //     { drug1: medications[i], drug2: medications[j] },
                //     { drug2: medications[i], drug1: medications[j] }
                // ]
                drug1: medications[i], drug2: medications[j]

            })

            if (interaction != null)
                interactions.push(interaction);

        }
    }
    return interactions;

}

module.exports = { findInteraction };