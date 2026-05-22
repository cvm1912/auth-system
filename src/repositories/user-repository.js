const crudRepository = require('./curd-repository')
const { User } = require('../models')

class userRepository extends crudRepository{
    constructor(){
        super(User);
    }
}

module.exports = userRepository;