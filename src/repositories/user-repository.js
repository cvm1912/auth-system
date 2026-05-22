const {crudRepository} = require('./index')
const { User } = require('../models')

class userRepository extends crudRepository{
    constructor(){
        super(User);
    }
}

module.exports = userRepository;