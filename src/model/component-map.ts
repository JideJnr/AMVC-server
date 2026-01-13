export const COMPONENT_MAP = {
    "Button / Primary" : {
        ionic : "IonButton",
        props : { 
            color: "primary",
            expand: "block"
        }
    },
    "Card / Default" : {
        ionic: "IonCard"
    },
    "Input / Text " : {
        ionic: "IonInput",
        props: { 
            fill : "outline"
        }
    }
} as const;