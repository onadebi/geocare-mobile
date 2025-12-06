import appsettings from "../config/appsetting";

export class ConfigurationService {

    getAppDetails =(): typeof appsettings.app_details =>{
        return appsettings.app_details;
    }

}


