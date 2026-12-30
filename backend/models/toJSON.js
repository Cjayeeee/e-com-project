// Shared JSON output: sends "id" instead of "_id" and hides internal fields.
export const toJSON = {
    versionKey: false,
    transform: (doc, ret) => {
        // Cart items have no _id of their own, so only add "id" when there is one.
        if (ret._id) ret.id = ret._id.toString();
        delete ret._id;
        delete ret.password;
        return ret;
    },
};
