import Joi from 'joi';

// Schéma de validation des champs d'une banque
export const banqueValidation = (data) => {
    const schema = Joi.object({
        nom: Joi.string().required().label("Nom de la banque"),
        montant: Joi.number().required().label("Montant"),
        dureeRemboursement: Joi.number().required().label("Durée de remboursement"),
        tauxInteretMinimal: Joi.number().required().label("Taux d’intérêt minimal"),
        delaisGrace: Joi.number().required().label("Délais de grâce"),
        dureeEtudeDossier: Joi.number().required().label("Durée d’étude du dossier"),
        MaximumPret: Joi.number().required().label("Maximum de prêt à accorder"),
        minimumApport: Joi.number().required().label("Minimum d’apport"),
        image: Joi.string().required().label("Image de la banque")
    });

    return schema.validate(data, { abortEarly: false });
};
