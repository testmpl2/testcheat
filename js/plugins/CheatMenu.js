(function () {

    // Key bindings
    const KeyCode_OpenCheat = {{.Binds.Open}};             // Open cheat.
    const KeyCode_Noclip = {{.Binds.NoClip}};                // Noclip key.
    const KeyCode_HideWindow = {{.Binds.Open}};            // Key to hide window.
    const KeyCode_SkipText = {{.Binds.TextSkip}};              // Key to text skip.

    const KeyCode_SaveWindow = {{.Binds.Save}};            // Key to open Save game window.
    const KeyCode_LoadWindow = {{.Binds.Load}};            // Key to open Load game window.


    // Settings
    const CheatMenu_Focus = false;            // Give focus to the cheat menu on open key. (Default 'false' will close cheat when pressed)
    const defaultMoveSpeed = 4;               // Change the default movement speed

    const YepGameTitlesToExclude = [

    ];

    ConfigManager["CheatToggleSkip"] = true;
    ConfigManager["CheatToggleHide"] = true;

    Input.keyMapper[KeyCode_SkipText] = "cheatMessageSkip";
    Input.keyMapper[KeyCode_HideWindow] = "cheatMessageHide";
    Input.keyMapper[KeyCode_SaveWindow] = "cheatSaveWindow";
    Input.keyMapper[KeyCode_LoadWindow] = "cheatLoadWindow";



    // Code
    var SavingtheoldInput_onKeyDown = Input._onKeyDown;
    var SavingtheoldInput_onKeyUp = Input._onKeyUp;
    var currentSpeed = 1;
    var currentRate = 1;
    var isGameMZ = true;
    var CheatMenuState = true;
    var CheatAlwaysSave = true;
    var CheatMenu;

    //Modify default move speed
    var real_commandNewGame = Scene_Title.prototype.commandNewGame;
    Scene_Title.prototype.commandNewGame = function () {
        real_commandNewGame.call(this);
        $gamePlayer.setMoveSpeed(defaultMoveSpeed, true)
    };

    Input._onKeyDown = function (event) {
        if (event.keyCode == KeyCode_OpenCheat) {
            try {
                if (CheatMenu.closed) {
                    CheatMenuState = CheatMenu.closed;
                }
            } catch (e) { }
            if (CheatMenuState) {
                CheatMenu = window.open("Cheat.html", "Cheat menu", "width=300,height=350,location=no,toolbar=no,statusbar=no,resizeable=no");
                CheatMenu.resizeTo(550, 570);
                CheatMenuState = false;
            } else if (CheatMenuState == false) {
                if (CheatMenu_Focus) {
                    CheatMenu.focus();
                } else {
                    CheatMenu.close();
                    CheatMenuState = true;
                }
            }
            window.onunload = function () {
                if (CheatMenu && !CheatMenu.closed) {
                    CheatMenu.close();
                }
            };
        }
        if (event.keyCode == KeyCode_Noclip && SceneManager._scene instanceof Scene_Map) {
            if ($gameParty.isNoclipCTRL()) {
                $gamePlayer.setThrough(1);
            }
        }
        SavingtheoldInput_onKeyDown.call(this, event);
    };
    Input._onKeyUp = function (event) {
        if (event.keyCode == KeyCode_Noclip && SceneManager._scene instanceof Scene_Map) {
            if ($gameParty.isNoclipCTRL()) {
                $gamePlayer.setThrough(0);
            }
        }
        SavingtheoldInput_onKeyUp.call(this, event);
    };
    Game_Party.prototype.isNoclipCTRL = function () {
        if (typeof (this._isCTRLNoclip) == "undefined") {
            this._isCTRLNoclip = false;
        }
        return this._isCTRLNoclip;
    }
    Game_Party.prototype.setNoclipCTRL = function (condition) {
        this._isCTRLNoclip = condition;
    };



    CheatShowWindow = true;
    var realWindow_Message = Window_Message.prototype.update;
    Window_Message.prototype.update = function () {
        if (CheatShowWindow === true) {
            realWindow_Message.call(this, event);
        }
        if (Input.isPressed("ok") || TouchInput.isTriggered("ok")) {
            CheatShowWindow = true;
        }
        if (Input.isTriggered("cheatMessageHide") === true) {
            CheatShowWindow = !CheatShowWindow;
        }
        if (Input.isPressed("cheatSaveWindow")) {
            SceneManager.push(Scene_Save);
        }
        if (Input.isPressed("cheatLoadWindow")) {
            SceneManager.push(Scene_Load);
        }
        if (ConfigManager["CheatToggleHide"]) {
            this.visible = CheatShowWindow;
            if (isGameMZ) {
                try {
                    this._nameBoxWindow.visible = CheatShowWindow;
                } catch (err) {
                    isGameMZ = false;
                }
            }
        }
    }

    var realWindow_ChoiceList = Window_ChoiceList.prototype.update;
    Window_ChoiceList.prototype.update = function () {
        realWindow_ChoiceList.call(this, event);
        this.visible = CheatShowWindow;
    };
    Window_Message.prototype.updateShowFast = function () {
        if (Input.isPressed("cheatMessageSkip") === true) {
            this._showFast = true;
            this._pauseSkip = true;
        }
    }
    var RealWindow_Message_updateInput = Window_Message.prototype.updateInput;
    Window_Message.prototype.updateInput = function () {
        var ret = RealWindow_Message_updateInput.call(this);

        if (this.pause && Input.isPressed("cheatMessageSkip")) {
            if (ConfigManager["CheatToggleSkip"]) {
                this.pause = false;
                if (!this._textState) {
                    this.terminateMessage();
                }
                return true;
            }
        }

        return ret;
    };
    if (!YepGameTitlesToExclude.includes(document.title)) {
        try {
            if (Imported.YEP_MessageCore) {
                var MRP_HIDERIGHTCLICK_WNB_UPDATE = Window_NameBox.prototype.update;
                Window_NameBox.prototype.update = function () {
                    MRP_HIDERIGHTCLICK_WNB_UPDATE.call(this);
                    if (this._parentWindow.isOpen() && this.isOpen()) {
                        this.visible = this._parentWindow.visible;
                    }
                }
            }
        } catch (err) {
            console.error(err.message);
        }
    }

    //  Toggle hide window
    SceneManager.UpdateWindowHide = function () {
        ConfigManager["CheatToggleHide"] = !ConfigManager["CheatToggleHide"];
    };
    //  Toggle skip text
    SceneManager.UpdateSkipText = function () {
        ConfigManager["CheatToggleSkip"] = !ConfigManager["CheatToggleSkip"];
    };
    SceneManager.GetWindowHide = function () {
        return ConfigManager["CheatToggleHide"];
    };
    SceneManager.GetSkipText = function () {
        return ConfigManager["CheatToggleSkip"];
    };

    //  Speedhack
    SceneManager.UpdateSpeedhack = function (Speed) {
        currentSpeed = Speed;
        currentRate = Speed;
    };

    SceneManager.GetSpeedhack = function () {
        return currentSpeed;
    };

    var RealSceneManager_updateScene = SceneManager.updateScene;
    SceneManager.updateScene = function () {
        RealSceneManager_updateScene.call(this);
        if (currentSpeed === 1.25) {
            currentRate += 0.25;
            if (currentRate > 2) currentRate = 1.25;
        } else if (currentSpeed === 1.5) {
            currentRate += 0.5;
            if (currentRate > 2) currentRate = 1.5;
        }
    };
    var RealScene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function () {
        for (var i = 0; i < Math.floor(currentRate); i++) {
            RealScene_Map_update.call(this)
        }
    };

    var RealSpriteset_Base_update = Spriteset_Base.prototype.update;
    Spriteset_Base.prototype.update = function () {
        for (var i = 0; i < Math.floor(currentRate); i++) {
            RealSpriteset_Base_update.call(this);
        }
    };

    //  Instant text
    var TextHookFastText = Window_Message.prototype.clearFlags;
    Window_Message.prototype.clearFlags = function () {
        TextHookFastText.call(this);
        this._showFast = true;
        this._lineShowFast = true;
        this._pauseSkip = false;
    };

    //  Only player can set move speed
    Game_CharacterBase.prototype.setMoveSpeed = function (moveSpeed, isCheat = false) {
        if (isCheat) {
            this._moveSpeed = moveSpeed;
        }
    };

    //  Battle
    Game_Party.prototype.isAutoWinBattle = function () {
        return this._AutoWinBattle;
    }

    Game_Party.prototype.setAutoWinBattle = function () {
        this._AutoWinBattle = !this._AutoWinBattle;
    }

    var _BattleManager_startBattle = BattleManager.startBattle;
    BattleManager.startBattle = function () {
        _BattleManager_startBattle.call(this);
        if ($gameParty.isAutoWinBattle()) {
            BattleManager.processVictory();
        }
    };

    //  Actor parameters
    Game_BattlerBase.prototype.setParam = function (id, value) {
        this._paramPlus[id] = 0;
        this._baseParamCache = [];
        this._paramPlus[id] = value - this.param(id);
        this.refresh();
    };

    //  Always enable save
    var _Window_MenuCommand = Window_MenuCommand.prototype.makeCommandList;
    Window_MenuCommand.prototype.makeCommandList = function () {
        _Window_MenuCommand.call(this);
        if (CheatAlwaysSave) {
            $gameSystem.enableSave();
        }
    };
    /*
    var RealmakeCommandList = Window_Options.prototype.makeCommandList;
    Window_Options.prototype.makeCommandList = function() {
        RealmakeCommandList.call(this, event);
        this.addCheatMenuOptions();
    };
    Window_Options.prototype.addCheatMenuOptions = function() {
        this.addCommand("Text skip", 'CheatToggleSkip');
        this.addCommand("Textbox hide", 'CheatToggleHide');
    };
*/

    //=============================================================================
    //  
    // Cheat Menu Options
    //  
    //=============================================================================

    //Enable DEBUG Mode
    Game_Temp.prototype.setPlaytest = function (Debug) {
        this._isPlaytest = Debug;
    };
})();