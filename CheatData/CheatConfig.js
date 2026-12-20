/*
                     _____ _                _     _____              __ _       
                    /  __ \ |              | |   /  __ \            / _(_)      
                    | /  \/ |__   ___  __ _| |_  | /  \/ ___  _ __ | |_ _  __ _ 
                    | |   | '_ \ / _ \/ _` | __| | |    / _ \| '_ \|  _| |/ _` |
                    | \__/\ | | |  __/ (_| | |_  | \__/\ (_) | | | | | | | (_| |
                     \____/_| |_|\___|\__,_|\__|  \____/\___/|_| |_|_| |_|\__, |
                    #######################################################__/ |
                    ################## Created By: Aziien #################|___/ 
                    ############################################################
*/

//  true|false      Auto pause game when cheat menu becomes active.
var autoPause = {{.AutoPause}};

//  true|false      Auto update items in cheat menu so they will always show the true value.           
var autoUpdate = {{.AutoUpdate}};

//  Variable        This value will be used when using the red and green quick edit buttons.
var easyEdit = "{{.QuickEditValue}}";

//  true|false      This indicates if only the selected tab or everything will be refreshed.
var ActiveTabOnly = {{.ActiveTabOnly}};

//  true|false      This indicates if noclip should be on at all times or when holding ctrl.
var NoclipOnControl = false;