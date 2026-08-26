
'use strict';

import {BaseDocument} from 'loopar';

export default class FelixContact extends BaseDocument {
    constructor(props){
        super(props);
    }

    async validate(){
      await super.validate();
      console.log(["Test Validate", this.sender_name])
    }
}