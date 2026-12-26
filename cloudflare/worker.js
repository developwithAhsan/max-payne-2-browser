const ORIGIN = "https://maxpayne2.cc";
const ROUTE_DATA = {"03_First_Hospital":{"ldb":"03_First_Hospital.ldb","next":"04_Warehouse","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(hospital_end);","at":126695,"in":"::startroom::initialization.end_level"},"exit":["::morgue::camera4.start"],"send":["::morgue::camera4->FSM_StartTimer(cut);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(hospital_end);"],"why":"first hop; chain morgue::camera4.start -[@589346]-> morgue::camera4.cut -[@589676]-> morgue::camera4.fadeout -[@589742]-> morgue::camera4.stop -[@589431]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(hospital_end); @126695","ff":[{"name":"Cinematic 030","t":"::intensive::t_toggle_cine_030.t_activate","send":["::intensive::t_toggle_cine_030->FSM_StartTimer(1);","MaxPayne_GameMode->GM_ChangeMotionBlur(0.8,0xccffaa,0.4,1,2);","::intensive::t_toggle_cine_030->FSM_Send(start_030);"],"direct":["player->FSM_Send(030_starts);"],"why":"trigger handler replayed; chain intensive::t_toggle_cine_030.t_activate -[@625277]-> intensive::t_toggle_cine_030.start_030 -[@625099]-> player.030_starts sends mocap_cinematic_mode_on @15011"},{"name":"Cinematic 035","t":"::surgery_area::t_035.t_activate","send":["::outside::lightning_randomizer_parent::soundtrack_controller->FSM_Switch(max_inside);","player->FSM_Send(035_starts);","::intensive_outside::siren->FSM_Send(stop);","::surgery_area::t_035->FSM_Switch(normal);"],"direct":["player->FSM_Send(035_starts);"],"why":"trigger handler replayed; chain surgery_area::t_035.t_activate -[@181158]-> player.035_starts sends mocap_cinematic_mode_on @16705"},{"name":"Cinematic 040","t":"::surgery_area::t_rain01.t_activate","send":["::intensive_outside::rain->FSM_Send(stop);","::surgery_area::040_cine_control->FSM_Send(start);","::surgery_area::t_rain01->FSM_Switch(normal);"],"direct":["player->FSM_Send(040_starts);"],"why":"trigger handler replayed; chain surgery_area::t_rain01.t_activate -[@200370]-> surgery_area::040_cine_control.start -[@153589]-> player.040_starts sends mocap_cinematic_mode_on @17961"},{"name":"Cinematic 060","t":"::lobby::Trigger_00.t_activate","send":["player->FSM_Send(060_starts);","::lobby::Trigger_00->T_Enable(false);"],"direct":["player->FSM_Send(060_starts);"],"why":"trigger handler replayed; chain lobby::trigger_00.t_activate -[@147058]-> player.060_starts sends mocap_cinematic_mode_on @19206"}]},"04_Warehouse":{"ldb":"04_Warehouse.ldb","next":"05_First_Vodka","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end);","at":29475,"in":"player.140_ends"},"exit":["::backside::end_cine_safetrigger.t_activate"],"send":["::backside::end_cine_safetrigger->FSM_Send(activate);"],"direct":["player->FSM_Send(140_begins);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end);"],"why":"trigger handler replayed; chain backside::end_cine_safetrigger.t_activate -[@69376]-> backside::end_cine_safetrigger.activate -[@69255]-> player.140_begins -[@0]-> player.140_ends sends MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end); @29475","ff":[{"name":"Cinematic 100","t":"::hall01::t_cine.t_activate","send":["::hall01::t_cine->T_Enable(false);","::hall01::t_cine->FSM_StartTimer(1);","::hall01::TV_Button04->FSM_Send(start_show);","::hall01::TV_Button04->FSM_Send(toggle);","::hall01::t_cine->FSM_Send(cinematic_100);"],"direct":["::hall01::t_cine->FSM_Send(cinematic_100);"],"why":"trigger handler replayed; chain hall01::t_cine.t_activate -[@497014]-> hall01::t_cine.cinematic_100 sends mocap_cinematic_mode_on @496657"},{"name":"Cinematic 110","t":"::hall01::t_cinematic_110.t_activate","send":["::hall01::t_cinematic_110->T_Enable(false);","::hall01::t_cinematic_110->FSM_StartTimer(cine_timer);","::startroom::door_parent::d_door_to_yard::prefab::door->FSM_Send(Lock);"],"direct":["::hall01::t_cinematic_110->FSM_Send(cinematic_110);"],"why":"trigger handler replayed; chain hall01::t_cinematic_110.t_activate -[@505931]-> hall01::t_cinematic_110.cine_timer -[@506210]-> hall01::t_cinematic_110.cinematic_110 sends mocap_cinematic_mode_on @505267"},{"name":"Cinematic 130","t":"::workshop::t_cinematic_130.t_activate","send":["::workshop::t_cinematic_130->T_Enable(false);","::workshop::t_cinematic_130->FSM_Send(cinematic_130);","::hall_center::door_to_hall_center->FSM_Send(close);","::hall_center::prefab_door_panel02::prefab::panel->FSM_Send(switch_off);","::staircase::d_door_to_staircase::prefab::door->FSM_Send(Lock);","::workshop_storage::counter01->A_StopAll3DSounds(\"\");","MaxPayne_HUDMode->MPHM_FlashToColor(0x000000ff,0,0.1,0.5);"],"direct":["::workshop::t_cinematic_130->FSM_Send(cinematic_130);"],"why":"trigger handler replayed; chain workshop::t_cinematic_130.t_activate -[@291487]-> workshop::t_cinematic_130.cinematic_130 sends mocap_cinematic_mode_on @290540"},{"name":"Cinematic 135","t":"::hall01::t_cinematic_135.t_activate","send":["::hall01::t_cinematic_135->FSM_StartTimer(fade);","::hall01::t_cinematic_135->T_Enable(false);"],"direct":["::hall01::t_cinematic_135->FSM_Send(cinematic_135);"],"why":"trigger handler replayed; chain hall01::t_cinematic_135.t_activate -[@504257]-> hall01::t_cinematic_135.fade -[@505002]-> hall01::t_cinematic_135.cinematic_135 sends mocap_cinematic_mode_on @503165"}]},"05_First_Vodka":{"ldb":"05_First_Vodka.ldb","next":"06_First_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end);","at":826901,"in":"::startroom::Start_FSM.end"},"exit":["::17_endroom::end_trigger.t_activate"],"send":["player->FSM_Send(170_begins);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end);"],"why":"counter full: the line it sends on; chain 17_endroom::end_trigger.t_activate -[@138904]-> 17_endroom::end_counter.add -[@138718]-> player.170_begins -[@0]-> player.170_ends -[@37843]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end); @826901","ff":[{"name":"Cinematic 160","t":"::15_lobbybar::2nd_lobby_group_death_counter.start_cine160","send":["player->FSM_Send(160_begins);"],"direct":["player->FSM_Send(160_begins);"],"why":"counter full: the line it sends on; chain 15_lobbybar::2nd_lobby_group_death_counter.start_cine160 -[@94461]-> player.160_begins sends mocap_cinematic_mode_on @34641"}]},"06_First_Dream":{"ldb":"06_First_Dream.ldb","next":"07_Maxs_Apartment","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end);","at":278451,"in":"::StartRoom::End_controller.timer_3_fadeout"},"exit":["::10_Interrogation::Interrogation_Master.ondeath"],"send":["::10_Interrogation::Interrogation_Master->FSM_Send(touch);"],"direct":["::StartRoom::End_controller->FSM_StartTimer(timer_3_fadeout);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end);"],"why":"counter full: the line it sends on; chain 10_interrogation::interrogation_master.ondeath -[@21315]-> 10_interrogation::interrogation_master.touch -[@17831]-> 10_interrogation::interrogation_master.end_interrogation -[@21127]-> startroom::end_controller.timer_0 -[@277795]-> startroom::end_controller.timer_1 -[@277923]-> startroom::end_controller.timer_2 -[@278298]-> startroom::end_controller.timer_3_fadeout sends MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end); @278451","ff":[{"name":"Cinematic 190","t":"::10_Interrogation::Trigger_00.t_activate","send":["::10_Interrogation::Trigger_00->T_Enable(false);","::10_Interrogation::Interrogation_Master->FSM_StartTimer(01_cinematic_190);","player->C_RemoveAllWeapons(Empty);"],"direct":["::10_Interrogation::Interrogation_Master->FSM_StartTimer(01_cinematic_190);"],"why":"trigger handler replayed; chain 10_interrogation::trigger_00.t_activate -[@16245]-> 10_interrogation::interrogation_master.01_cinematic_190 sends mocap_cinematic_mode_on @18007"}]},"07_Maxs_Apartment":{"ldb":"07_Maxs_Apartment.ldb","next":"07_Maxs_Apartment_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end);","at":33420,"in":"player.242_ends"},"exit":["::End_Room01::t_speak.t_activate"],"send":["::End_Room01::t_speak->T_Enable(false);","player->FSM_Send(242_starts);"],"direct":["player->FSM_Send(242_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end);"],"why":"trigger handler replayed; chain end_room01::t_speak.t_activate -[@1017946]-> player.242_starts -[@0]-> player.242_ends sends MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end); @33420","ff":[{"name":"Cinematic 240","t":"::basement::t_janitor.t_activate","send":["::basement::t_janitor->T_Enable(false);","player->FSM_Send(240_starts);","::first_floor_corridor03::t_enemies->T_Enable(1);","::first_floor_corridor04::npc01_g0->FSM_Send(die);"],"direct":["player->FSM_Send(240_starts);"],"why":"trigger handler replayed; chain basement::t_janitor.t_activate -[@797570]-> player.240_starts sends mocap_cinematic_mode_on @32510"}]},"07_Maxs_Apartment_B":{"ldb":"07_Maxs_Apartment_B.ldb","next":"08_First_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end);","at":24719,"in":"::yard::fsm_end_messages.end"},"exit":["::yard::t_enemies02.ondeath"],"send":["::yard::fsm_end->FSM_StartTimer(end);"],"direct":["::yard::fsm_end_messages->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end);"],"why":"counter full: the line it sends on; chain yard::t_enemies02.ondeath -[@33404]-> yard::fsm_end.killed -[@89965]-> yard::fsm_end.end -[@90825]-> yard::fsm_end.end2 -[@91249]-> yard::fsm_end_messages.end sends MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end); @24719","ff":[{"name":"Cinematic 250","t":"::hall::t_hooker02.cinematic_250","send":["player->FSM_Send(250_starts);"],"direct":["player->FSM_Send(250_starts);"],"why":"first hop; chain hall::t_hooker02.cinematic_250 -[@383339]-> player.250_starts sends mocap_cinematic_mode_on @19797"}]},"08_First_Address_Unknown":{"ldb":"08_First_Address_Unknown.ldb","next":"09_Upper_East_Side","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end);","at":271200,"in":"::startroom::initialization.end_level"},"exit":["::monas_place::door::leftside_push.t_activate"],"send":["::monas_place::door->FSM_Send(Push_Leftside);","player->FSM_Send(320_starts);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end);"],"why":"trigger handler replayed; chain monas_place::door::leftside_push.t_activate -[@59698]-> player.320_starts -[@0]-> player.320_ends -[@18021]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end); @271200"},"09_Upper_East_Side":{"ldb":"09_Upper_East_Side.ldb","next":"10_Police_Station","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end);","at":247402,"in":"::startroom::initialization.end_level"},"exit":["::shaft2::elevator::t_cinematique.t_activate"],"send":["::shaft2::elevator::t_cinematique->FSM_Send(start);","::shaft2::elevator::t_cinematique->FSM_Switch(triggered);","::shaft2::elevator::camera1->FSM_Switch(teleported);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end);"],"why":"trigger handler replayed; chain shaft2::elevator::t_cinematique.t_activate -[@223981]-> shaft2::elevator::t_cinematique.start -[@223701]-> shaft2::elevator::camera1.start -[@222269]-> shaft2::elevator::camera1.cut -[@222804]-> player.360_starts -[@0]-> player.360_ends -[@43601]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end); @247402","ff":[{"name":"Cinematic 350","t":"::floor23::Mesh_03::Prefab_46::prefab::door::rightside_push.t_activate","send":["::floor23::pre_combat->FSM_Send(start);"],"direct":["player->FSM_Send(350_starts);"],"why":"first hop past door/switch hops; chain floor23::mesh_03::prefab_46::prefab::door::rightside_push.t_activate -[@147098]-> floor23::mesh_03::prefab_46::prefab::door.push_rightside -[@126726]-> floor23::mesh_03::prefab_46::prefab::door.leftside_opening -[@131403]-> floor23::mesh_03::prefab_46.pre_opened -[@125384]-> floor23::pre_combat.start -[@166170]-> floor23::pre_combat.fade -[@166293]-> player.350_starts sends mocap_cinematic_mode_on @42243"}]},"10_Police_Station":{"ldb":"10_Police_Station.ldb","next":"11_Second_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch( police_station_end );","at":31185,"in":"player.420_ends"},"exit":["::garage::t_end.t_activate"],"send":["::garage::t_end->T_Enable(false);","player->FSM_Send(420_starts);","::cells::e01->C_Hide(1);","::cells::e02->C_Hide(1);","::cells::e03->C_Hide(1);","::garage::e05->C_Hide(1);","::garage::e06->C_Hide(1);","::garage::e07->C_Hide(1);","::garage::enemy1->C_Hide(1);","::garage::enemy2->C_Hide(1);","::garage::enemy3->C_Hide(1);","::garage::enemy4->C_Hide(1);"],"direct":["player->FSM_Send(420_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch( police_station_end );"],"why":"trigger handler replayed; chain garage::t_end.t_activate -[@732841]-> player.420_starts -[@0]-> player.420_ends sends MaxPayne_GameMode->GM_SendMessageBatch( police_station_end ); @31185","ff":[{"name":"Cinematic 380","t":"::startroom::t_max_write_report.t_activate","send":["::startroom::t_max_write_report->T_Enable(0);","player->FSM_Send(380_starts);","::staircase::t_max_speak->T_Enable(0);","::interrogation01::t_lineup_not_yet->FSM_Switch(2);","::interrogation01::t_lineup_not_yet->T_Enable(false);"],"direct":["player->FSM_Send(380_starts);"],"why":"trigger handler replayed; chain startroom::t_max_write_report.t_activate -[@463114]-> player.380_starts sends mocap_cinematic_mode_on @21622"},{"name":"Cinematic 390","t":"::startroom::door::rightside_push.t_activate","send":["player->FSM_Send(390_starts);"],"direct":["player->FSM_Send(390_starts);"],"why":"first hop past door/switch hops; chain startroom::door::rightside_push.t_activate -[@398630]-> startroom::door.push_rightside -[@384390]-> startroom::fsm_door_cine_close.start_cine -[@383221]-> player.390_starts sends mocap_cinematic_mode_on @22918"},{"name":"Cinematic 400","t":"::cells::t_mona.t_activate","send":["::cells::t_mona->T_Enable(false);","::cells::t_mona->FSM_StartTimer(400_starts);","::interrogation01::h03->C_EnableShadow(1);","::cells::boozehound->A_StopAll3DSounds(\"Bip01 Head\");","::cells::boozehound->A_Play3DSound(police_station, dlg_1980, \"Bip01 Head\");","::cells::t_mona->FSM_StartTimer(2);","::cells::officer06->A_StopAll3DSounds(\"Bip01 Head\");","::cells::officer06->A_Play3DSound(police_station, dlg_2000, \"Bip01 Head\");","::cells::t_mona->FSM_StartTimer(3);","::cells::fsm_officer06_patrol->FSM_Send(patrol);","::cells::t_phone->FSM_Switch(off);","::cells02::officer05->A_StopAll3DSounds(\"Bip01 Head\");","::cells02::officer05->A_Play3DSound(police_station, dlg_2005, \"Bip01 Head\");"],"direct":["player->FSM_Send(400_starts);"],"why":"trigger handler replayed; chain cells::t_mona.t_activate -[@268921]-> cells::t_mona.400_starts -[@269624]-> player.400_starts sends mocap_cinematic_mode_on @24558"},{"name":"Cinematic 410","t":"::entrance_to_cells::t_bomb.t_activate","send":["player->FSM_Send(410_starts);","::entrance_to_cells::t_bomb->T_Enable(false);","::entrance_to_cells::t_phone02->FSM_Switch(1);","::entrance_to_cells::officer08->C_Hide(true);","::entrance_to_cells::officer08.AI->AI_EnableFeeling(false);","::entrance_to_cells::officer08.AI->AI_EnableSeeing(false);","::entrance_to_cells::officer08.AI->AI_EnableHearing(false);","::entrance_to_cells::officer08.AI->AI_AddCommand(ANIMATELOOPING, NOTHING, sit_idle_default);"],"direct":["player->FSM_Send(410_starts);"],"why":"trigger handler replayed; chain entrance_to_cells::t_bomb.t_activate -[@58559]-> player.410_starts sends mocap_cinematic_mode_on @28698"}]},"11_Second_Address_Unknown":{"ldb":"11_Second_Address_Unknown.ldb","next":"12_Condemned_Building","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_au_end);","at":56882,"in":"::startroom::initialization.end_level"},"exit":["::reception_area::t_end.t_activate"],"send":["player->FSM_Send(460_starts);","::reception_area::cleaner_boss->C_Hide(True);","::reception_area::t_end->T_Enable(false);","::reception_area::cleaner_boss->C_Hide(true);","::reception_area::cleaner_boss->C_RemoveAllWeapons(PumpShotgun);","::reception_area::cleaner_boss->C_SetCombatAnimations(true);","::reception_area::cleaner_boss->C_PickupWeapon(grenade);","::reception_area::cleaner_boss->C_PickupAmmo(grenade, 2);","::reception_area::cleaner_boss.AI->AI_SetTactic(Combat);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_au_end);"],"why":"trigger handler replayed; chain reception_area::t_end.t_activate -[@415975]-> player.460_starts -[@0]-> player.460_ends -[@26743]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(second_au_end); @56882","ff":[{"name":"Cinematic 440","t":"::noir_street_1::Prefab_163::prefab::door::rightside_push.t_activate","send":["player->FSM_Send(440_starts);"],"direct":["player->FSM_Send(440_starts);"],"why":"first hop past door/switch hops; chain noir_street_1::prefab_163::prefab::door::rightside_push.t_activate -[@226082]-> noir_street_1::prefab_163::prefab::door.push_rightside -[@210175]-> noir_street_1::prefab_163::prefab::door.leftside_opening -[@213648]-> noir_street_1::prefab_163.pre_opened -[@208873]-> player.440_starts sends mocap_cinematic_mode_on @25578"}]},"12_Condemned_Building":{"ldb":"12_Condemned_Building.ldb","next":"12_Condemned_Building_B","end":{"line":"Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);","at":177780,"in":"::7_b_corridor03::Mesh_01.t_activate"},"exit":["::7_b_corridor03::Mesh_01.t_activate"],"send":["Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);"],"force":["Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);"],"why":"trigger handler replayed; chain 7_b_corridor03::mesh_01.t_activate sends Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end); @177780"},"12_Condemned_Building_B":{"ldb":"12_Condemned_Building_B.ldb","next":"13_Construction_Site","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end);","at":15359,"in":"player.510_idle_at_end"},"exit":["::7_corridor_entrance::t_01.rightside_open"],"send":["player->FSM_Send(510_starts);"],"direct":["player->FSM_StartTimer(510_idle_at_end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end);"],"why":"first hop; chain 7_corridor_entrance::t_01.rightside_open -[@684566]-> player.510_starts -[@0]-> player.510_ends -[@14225]-> player.510_idle_at_end sends MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end); @15359"},"13_Construction_Site":{"ldb":"13_Construction_Site.ldb","next":"13_Construction_Site_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end);","at":149835,"in":"::StartRoom::start_FSM.end"},"exit":["::endroom::level_end.t_activate"],"send":["::endroom::level_end->T_Enable(false);","::endroom::level_end->FSM_StartTimer(delay);","::StartRoom::start_FSM->FSM_Send(end);"],"direct":["::StartRoom::start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end);"],"why":"trigger handler replayed; chain endroom::level_end.t_activate -[@157766]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end); @149835"},"13_Construction_Site_B":{"ldb":"13_Construction_Site_B.ldb","next":"13_Construction_Site_C","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end);","at":310108,"in":"::startroom::Start_FSM.end"},"exit":["::room12::end_trigger.t_activate"],"send":["::room12::end_trigger->T_Enable(false);","::startroom::Start_FSM->FSM_Send(end);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end);"],"why":"trigger handler replayed; chain room12::end_trigger.t_activate -[@310874]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end); @310108","ff":[{"name":"Cinematic 540","t":"::yard10::t_cinematic_540.t_activate","send":["::yard10::t_cinematic_540->T_Enable(false);","::yard10::t_cinematic_540->FSM_StartTimer(1);","::yard10::t_cinematic_540->FSM_Switch(mona_been_here);","player->FSM_Send(540_starts);","::yard10::Mesh_113->T_Enable(true);","::yard10::max_ragdoll->C_Hide(true);"],"direct":["player->FSM_Send(540_starts);"],"why":"trigger handler replayed; chain yard10::t_cinematic_540.t_activate -[@54424]-> player.540_starts sends mocap_cinematic_mode_on @27294"}]},"13_Construction_Site_C":{"ldb":"13_Construction_Site_C.ldb","next":"14_Second_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end);","at":105190,"in":"::Startroom::initialization.end"},"exit":["::second_yard::elevator::t_move.t_activate"],"send":["::yard_1::Max->FSM_Send(stop);","MaxPayne_GameMode->A_PlayMusic(04_choice);","::second_yard::e2.AI->AI_StopScripting();","::second_yard::e2.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point);","::second_yard::e2.AI->AI_AddCommand(STAND, NOTHING, \"\");","::second_yard::e4.AI->AI_StopScripting();","::second_yard::e4.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point01);","::second_yard::e4.AI->AI_AddCommand(STAND, NOTHING, \"\");","::last_hall::combat01::e1.AI->AI_StopScripting();","::last_hall::combat01::e1.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point02);","::last_hall::combat01::e1.AI->AI_AddCommand(STAND, NOTHING, \"\");","::last_hall::combat01::e3.AI->AI_StopScripting();","::last_hall::combat01::e3.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point);","::last_hall::combat01::e3.AI->AI_AddCommand(STAND, NOTHING, \"\");","::second_yard::elevator->DO_Animate(up);","::second_yard::elevator::t_move->FSM_Switch(up);","::second_yard::elevator::t_move->T_Enable(false);","::second_yard::elevator::t_move->FSM_StartTimer(1);","::second_yard::elevator::t_move->FSM_Switch(down);","::second_yard::elevator->DO_Animate(down);","::second_yard::elevator::t_move->T_Enable(false);","player->A_StopAll3DSounds(\"\");","player->A_Play3DSound(construction_site, dlg_1510_mona, \"\");","MaxPayne_GameMode->A_PlaySound(construction_site,dlg_1510_max);","player->FSM_Send(550_starts);"],"direct":["::Startroom::initialization->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end);"],"why":"trigger handler replayed; chain second_yard::elevator::t_move.t_activate -[@206733]-> player.550_starts -[@0]-> player.550_ends -[@25991]-> startroom::initialization.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end); @105190"},"14_Second_Dream":{"ldb":"14_Second_Dream.ldb","next":"15_Second_Hospital","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end);","at":44340,"in":"::15_endroom::Big_trigger.06_exit"},"exit":["::15_endroom::Trigger_01.t_activate"],"send":["::15_endroom::Trigger_01->T_Enable(false);","::15_endroom::Big_trigger->A_StopAll3DSounds(\"\");","::15_endroom::Trigger_01->FSM_StartTimer(timer_0);","::15_endroom::Trigger_01->FSM_StartTimer(timer_1);","::15_endroom::Trigger_01->FSM_StartTimer(timer_2);","::15_endroom::Trigger_01->FSM_StartTimer(timer_3);","::15_endroom::Trigger_01->FSM_StartTimer(timer_4);","::15_endroom::Big_trigger->FSM_StartTimer(pausealltimers);"],"direct":["::15_endroom::Big_trigger->FSM_StartTimer(06_exit);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end);"],"why":"trigger handler replayed; chain 15_endroom::trigger_01.t_activate -[@41699]-> 15_endroom::trigger_01.timer_4 -[@42175]-> 15_endroom::big_trigger.03_shoot -[@43599]-> 15_endroom::big_trigger.04_shoot2 -[@43875]-> 15_endroom::big_trigger.05_stopshooting -[@44234]-> 15_endroom::big_trigger.06_exit sends MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end); @44340"},"15_Second_Hospital":{"ldb":"15_Second_Hospital.ldb","next":"16_Second_Vodka","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end);","at":75264,"in":"::startroom::initialization.end_level"},"exit":["::garage::end_trigger.t_activate"],"send":["::garage::Mesh_23::Mesh_22::camera1->FSM_Send(start);","::garage::end_trigger->T_Enable(false);","::garage::commando_5->C_Hide(true);","::garage::commando_5->C_SetCombatAnimations(true);","::garage::commando_5->C_RemoveAllWeapons(MP5);","::garage::commando_5->C_PickupWeapon(grenade);","::garage::commando_5->C_PickupAmmo(grenade, 2);","::garage::commando_5.AI->AI_SetTactic(CoverCombat);","::garage::commando_5.AI->AI_SetTarget(PLAYER_GROUP);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end);"],"why":"trigger handler replayed; chain garage::end_trigger.t_activate -[@124569]-> garage::mesh_23::mesh_22::camera1.start -[@85664]-> garage::mesh_23::mesh_22::camera1.cut -[@86364]-> garage::mesh_23::mesh_22::camera1.door -[@86506]-> garage::mesh_23::mesh_22::camera1.last_timer -[@86594]-> garage::end_cine_control.stop -[@85051]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end); @75264"},"16_Second_Vodka":{"ldb":"16_Second_Vodka.ldb","next":"17_Crackhouse","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end);","at":1225453,"in":"::startroom::Start_FSM.end"},"exit":["::15_back::Prefab_94::prefab::collision01.ondeath"],"send":["::16_office::camera1->FSM_Send(start);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end);"],"why":"counter full: the line it sends on; chain 15_back::prefab_94::prefab::collision01.ondeath -[@74022]-> 16_office::end_death_counter.add -[@368020]-> 16_office::end_death_counter.delay -[@368205]-> 16_office::camera1.start -[@394580]-> 16_office::camera1.cut -[@395348]-> 16_office::camera2.start -[@393695]-> 16_office::camera2.cut -[@394184]-> 16_office::camera3.start -[@393021]-> 16_office::camera3.cut -[@393532]-> 16_office::camera4.start -[@392575]-> 16_office::camera4.cut -[@392896]-> 16_office::camera5.start -[@391947]-> 16_office::camera5.cut -[@392272]-> 16_office::camera5.stop -[@392095]-> 16_office::camera5.fade_delay -[@392452]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end); @1225453"},"17_Crackhouse":{"ldb":"17_Crackhouse.ldb","next":"18_Gognittis_Lot","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end);","at":35919,"in":"player.630_ends"},"exit":["::alley_last05::Max_in_out_state::trigger_out.t_activate"],"send":["::alley_last03::fsm_end->FSM_Send(check);"],"direct":["player->FSM_Send(630_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end);"],"why":"first hop past door/switch hops; chain alley_last05::max_in_out_state::trigger_out.t_activate -[@382209]-> alley_last05::max_in_out_state.out -[@381681]-> alley_last05::max_in_out_state.max_went_in -[@381025]-> alley_last03::fsm_end.check -[@179009]-> alley_last03::fsm_end.end -[@179195]-> player.630_starts -[@0]-> player.630_ends sends MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end); @35919","ff":[{"name":"Cinematic 620","t":"::StartRoom_cine::t_cine.t_activate","send":["::StartRoom_cine::t_cine->T_Enable(false);","player->FSM_Send(620_starts);"],"direct":["player->FSM_Send(620_starts);"],"why":"trigger handler replayed; chain startroom_cine::t_cine.t_activate -[@561113]-> player.620_starts sends mocap_cinematic_mode_on @35022"}]},"18_Gognittis_Lot":{"ldb":"18_Gognittis_Lot.ldb","next":"19_Third_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end);","at":929070,"in":"::startroom::start_fsm.end"},"exit":["::Backstreet::rain_street.open"],"send":["::end_room::camera2->FSM_Send(start);"],"direct":["::startroom::start_fsm->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end);"],"why":"first hop; chain backstreet::rain_street.open -[@1823762]-> end_room::camera2.start -[@861895]-> end_room::camera2.cut -[@862490]-> end_room::camera3.start -[@860049]-> end_room::camera3.cut -[@860900]-> end_room::camera3.stop -[@860492]-> end_room::camera3.end_delay -[@860959]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end); @929070"},"19_Third_Address_Unknown":{"ldb":"19_Third_Address_Unknown.ldb","next":"20_Third_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(third_au_end);","at":489383,"in":"::monas_place::camera3.stop"},"exit":["::backdrops_vortex::backdrop::Mesh_01::fire02::fire_large.down"],"send":["::monas_place::camera3->FSM_Send(stop);"],"direct":["::monas_place::camera3->FSM_Send(stop);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(third_au_end);"],"why":"first hop; chain backdrops_vortex::backdrop::mesh_01::fire02::fire_large.down -[@702770]-> monas_place::camera3.stop sends MaxPayne_GameMode->GM_SendMessageBatch(third_au_end); @489383"},"20_Third_Dream":{"ldb":"20_Third_Dream.ldb","next":"21_The_Manor","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end);","at":18856,"in":"player.700_ends"},"exit":["::10_end_corridor::Trigger_00.t_activate"],"send":["player->FSM_Send(700_starts);"],"direct":["player->FSM_Send(700_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end);"],"why":"trigger handler replayed; chain 10_end_corridor::trigger_00.t_activate -[@20368]-> player.700_starts -[@0]-> player.700_ends sends MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end); @18856"},"21_The_Manor":{"ldb":"21_The_Manor.ldb","next":"21_The_Manor_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(manor_end);","at":144094,"in":"::startroom::Start_FSM.end"},"exit":["::backyard::Max_in_out_state::trigger_out.t_activate"],"send":["::backyard::end_trigger->FSM_StartTimer(end_timer);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(manor_end);"],"why":"counter full: the line it sends on; chain backyard::max_in_out_state::trigger_out.t_activate -[@349004]-> backyard::max_in_out_state.out -[@348508]-> backyard::max_in_out_state.max_went_in -[@347754]-> backyard::end_trigger.add -[@349147]-> backyard::end_trigger.end_timer -[@349423]-> player.740_begins -[@0]-> player.740_ends -[@47988]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(manor_end); @144094","ff":[{"name":"Cinematic 720","t":"::entrance::manor_explosive2::prefab::detonator.ondeath","send":["player->FSM_Send(720_begins);"],"direct":["player->FSM_Send(720_begins);"],"why":"counter full: the line it sends on; chain entrance::manor_explosive2::prefab::detonator.ondeath -[@1546607]-> right_smallyard::total_group_death_counter_for_yard_cinematic.add -[@1440800]-> right_smallyard::total_group_death_counter_for_yard_cinematic.delay -[@1441074]-> player.720_begins sends mocap_cinematic_mode_on @46454"}]},"21_The_Manor_B":{"ldb":"21_The_Manor_B.ldb","next":null,"end":{"line":"::end_combat::end_message_machine->FSM_Send(start_end_sequence);","at":193972,"in":"::end_combat::shake_dummy1::shake_dummy2::end_camera8.stop"},"exit":["::end_combat::basket2::hole_intact.ondeath"],"send":["::end_combat::cinematic_start_safetrigger->FSM_Send(start_end_cinematic);"],"direct":["::end_combat::shake_dummy1::shake_dummy2::end_camera8->FSM_Send(stop);"],"force":["::end_combat::end_message_machine->FSM_Send(start_end_sequence);"],"why":"counter full: the line it sends on; chain end_combat::basket2::hole_intact.ondeath -[@255478]-> end_combat::cinematic_start_safetrigger.start_end_cinematic -[@260099]-> end_combat::end_camera1.start -[@208688]-> end_combat::end_camera1.cut -[@209381]-> end_combat::end_camera2.start -[@209663]-> end_combat::end_camera2.cut -[@210059]-> end_combat::end_camera3.start -[@204585]-> end_combat::end_camera3.cut -[@204811]-> end_combat::end_camera4.start -[@196063]-> end_combat::end_camera4.cut -[@196634]-> end_combat::end_camera5.start -[@195683]-> end_combat::end_camera5.cut -[@195871]-> end_combat::end_camera6.start -[@201856]-> end_combat::end_camera6.cut -[@202600]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.start -[@193733]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.cut -[@194166]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.stop sends ::end_combat::end_message_machine->FSM_Send(start_end_sequence); @193972"}};
const MAP_CACHE_KEY = new Request("https://mp2-proxy-internal.invalid/v1/asset-map");
const LOADING_JS_OVERRIDE = String.raw`// Loading experience for the browser shell. This observes loader facts only; it never changes game code or input.
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const boot = $('boot'), lvl = $('lvl');
  if (!boot || !lvl) return;
  const t0 = performance.now(), MB = n => (n / 1048576).toFixed(1);
  const EST_RAW = window.RN_RAW || 160 * 1048576;
  const S = { dl:{got:0,total:0,done:false,rawKnown:false}, compiled:false, instAt:0, startAt:0,
    img:{n:0,count:0,got:0,bytes:0}, snap:false, snapGot:0, snapTotal:0, data:false, first:false, sub:'' };
  const ST = [['dl','Downloading engine'],['compile','Compiling engine'],['data','Preparing game data'],['start','Starting Max Payne 2']];
  const wantMovies = new URLSearchParams(location.search).get('movies') === '1';
  const stageEl = $('b-stage'), numEl = $('b-num'), percentEl = $('b-percent'), barEl = $('b-bar'), hintEl = $('b-hint');
  const tipKind = $('b-tip-kind'), tipTitle = $('b-tip-title'), tipText = $('b-tip');
  let timer = 0, bootGone = false, tipTimer = 0, tipIndex = -1;

  const tips = [
    ['BULLET TIME','Control the pace','Bullet Time slows the action, giving you a little more time to line up a shot. Use the control assigned in the game options.'],
    ['SHOOTDODGE','Move while the action slows','Shootdodge combines a leap with gunfire. Check the original control binding in Options before starting a fight.'],
    ['PAINKILLERS','Watch your health','Painkillers restore health. Collect them when you find them and use them before a fight gets desperate.'],
    ['WEAPON NOTES','Choose the right range','Shotguns are strongest up close. Give yourself distance when using a precision weapon.'],
    ['DUAL SIDEARMS','More fire, more rounds','Dual-wielded pistols can put pressure on enemies quickly, but keep an eye on ammunition and reload between encounters.'],
    ['AUTOMATIC WEAPONS','Control your bursts','Automatic weapons can spend ammunition quickly. Short, deliberate bursts help you stay ready for the next encounter.'],
    ['DESKTOP CONTROLS','Your key bindings are yours','The original PC controls can be viewed and changed in the game’s Options menu. Mouse sensitivity can be adjusted there too.'],
    ['GAMEPAD','Use the standard layout','The left stick moves and the right stick aims. The right trigger fires; the left trigger activates Bullet Time.'],
    ['MOBILE CONTROLS','Move with the left thumb','Touch movement uses a virtual stick where your left thumb lands. Drag on the right side to look and aim.'],
    ['MOBILE HUD','Your fire button can aim too','On touch devices, hold Fire to shoot; dragging from the fire area also helps aim. Use the nearby buttons for the other actions.'],
    ['WEAPON SWITCHING','Keep a second option ready','Switch weapons with the game’s weapon controls. On touch screens, use the previous/next buttons in the weapon strip.'],
    ['RELOAD TIP','Reload between encounters','A quiet moment is a good time to reload. Avoid discovering an empty magazine halfway through a firefight.'],
    ['GRAPHIC NOVEL','The story is part of the game','Max Payne 2 uses graphic-novel panels to tell its story. Let the sequence play or use the game’s page controls.'],
    ['SAVES','Your browser stores progress locally','Supported saves stay in this browser on this device. Clearing site data or switching browsers can remove or separate them.'],
    ['PERFORMANCE','Give the game some room','Closing heavy background tabs can help on devices with limited memory or integrated graphics.'],
    ['AUDIO','Enable sound after the first tap','Browsers may wait for a click or tap before enabling audio. Interact with the page if sound has not started.'],
    ['CAMERA','Look around before advancing','Use the mouse or right-side touch drag to look around and check the space ahead before moving into danger.'],
    ['MISSION LOAD','Large levels need a moment','The next mission may load shared data and level-specific files. Keep the tab open until the game reports that loading is complete.']
  ];

  function setTip(index) {
    if (!tips.length) return;
    tipIndex = (index + tips.length) % tips.length;
    const [kind,title,body] = tips[tipIndex];
    if (tipKind) tipKind.textContent = kind;
    if (tipTitle) tipTitle.textContent = title;
    if (tipText) tipText.textContent = body;
    if (tipKind) tipKind.dataset.index = String(tipIndex);
  }
  function nextTip() { setTip(tipIndex + 1); }
  function startTips() {
    if (tipTimer) return;
    setTip(0);
    tipTimer = setInterval(nextTip, 6200);
  }
  function stopTips() { clearInterval(tipTimer); tipTimer = 0; }

  const frac = () => {
    const f = {};
    f.dl = S.dl.total ? Math.min(1, S.dl.got / S.dl.total) : 0;
    f.compile = S.compiled ? 1 : S.dl.done ? .5 : 0;
    f.data = S.data ? 1 : S.snapTotal ? Math.min(.97, S.snapGot / S.snapTotal) : S.snap ? .5 : S.img.bytes ? Math.min(.97, S.img.got / S.img.bytes) : 0;
    f.start = S.first ? 1 : S.instAt ? 1 - Math.exp(-(performance.now() - S.instAt) / 6000) : 0;
    return f;
  };
  const clock = n => String(Math.floor(n / 60)).padStart(2,'0') + ':' + String(n % 60).padStart(2,'0');

  function paint() {
    if (bootGone) return;
    const f = frac();
    const cur = ST.find(([k]) => f[k] < 1) || ST[3];
    const k = cur[0];
    let label = cur[1];
    if (k === 'start' && !S.startAt) S.startAt = performance.now();
    const totalBytes = S.dl.total || EST_RAW;
    const downloadedBytes = Math.min(S.dl.got, totalBytes);
    const progress = totalBytes ? Math.max(0, Math.min(1, downloadedBytes / totalBytes)) : 0;
    const percent = Math.floor(progress * 100);
    if (k === 'data' && S.snap) label = 'Restoring your menu';
    if (k === 'start' && S.sub) label = S.sub;
    if (barEl) barEl.style.setProperty('--p', progress.toFixed(4));
    if (stageEl) stageEl.textContent = label;
    if (numEl) numEl.textContent = MB(downloadedBytes) + ' MB / ' + MB(totalBytes) + ' MB';
    if (percentEl) percentEl.textContent = percent + '%';
    const elapsed = Math.floor((performance.now() - t0) / 1000);
    const startElapsed = S.startAt ? Math.floor((performance.now() - S.startAt) / 1000) : 0;
    boot.dataset.stage = k;
    if (hintEl) {
      hintEl.textContent = k === 'start' ? 'Startup elapsed ' + clock(startElapsed) + ' · ' + (S.sub || 'Waiting for the first game frame')
        : k === 'dl' && elapsed > 8 ? 'First visit downloads the engine. A saved browser copy can speed up later visits.'
        : k === 'data' && S.snap && S.snapTotal ? 'Restoring menu snapshot · ' + MB(S.snapGot) + ' / ' + MB(S.snapTotal) + ' MB'
        : k === 'data' && S.img.count ? S.img.n + ' / ' + S.img.count + ' game files · ' + MB(S.img.got) + ' MB loaded'
        : 'Elapsed ' + clock(elapsed);
    }
  }
  function hideBoot() {
    if (bootGone) return;
    bootGone = true;
    clearInterval(timer);
    stopTips();
    boot.classList.add('off');
    setTimeout(() => { boot.style.display = 'none'; }, 420);
  }

  // Mission overlay: it remains visible until the game's real "level load: done" event.
  let lvlTick = 0, lvlTipTimer = 0, lvlSince = 0, lvlWas = '', lvlTipIndex = 0;
  const levelTips = [
    ['MISSION NOTE','Shared game data is reused where possible between missions.'],
    ['COMBAT NOTE','Keep an eye on ammunition and reload when the area is quiet.'],
    ['BULLET TIME','Slow the action when you need a clearer moment to aim.'],
    ['HEALTH CHECK','Painkillers restore health. Save them for when you need them.'],
    ['CONTROLS','Desktop bindings can be checked or changed from the game’s Options menu.'],
    ['TOUCH','Left thumb moves; drag on the right side to look and aim.'],
    ['GAMEPAD','Left stick moves, right stick aims, right trigger fires.'],
    ['WEAPON NOTE','Shotguns favour close encounters; precision weapons suit longer sight lines.'],
    ['PLEASE WAIT','Keep this tab open while the mission’s required files are prepared.']
  ];
  const NAME = id => id ? id.replace(/^\d+_/,'').replace(/_[BC]$/,'').replace(/_/g,' ').replace(/\bMaxs\b/,"Max's") : '';
  const guestLevel = () => { try { return window.MPFF?.read?.()?.level || ''; } catch { return ''; } };
  const lvlName = $('lvl-name'), lvlTime = $('lvl-time'), lvlTipKind = $('lvl-tip-kind'), lvlTip = $('lvl-tip-text'), lvlStatus = $('lvl-status');
  function paintLevel(name) {
    if (lvlName) lvlName.textContent = name ? NAME(name) : 'Preparing mission';
    if (lvlTime) lvlTime.textContent = clock(Math.floor((performance.now() - lvlSince) / 1000));
    const elapsed = (performance.now() - lvlSince) / 1000;
    if (lvlStatus) lvlStatus.textContent = elapsed > 40 ? 'This mission is taking longer than usual. Keep the tab open while it finishes.' : 'Preparing level data and resources';
  }
  function setLevelTip() {
    const item = levelTips[lvlTipIndex % levelTips.length];
    if (lvlTipKind) lvlTipKind.textContent = item[0];
    if (lvlTip) lvlTip.textContent = item[1];
    lvlTipIndex++;
  }
  function lvlStart() {
    lvlSince = performance.now();
    lvlWas = new URLSearchParams(location.search).get('level') || guestLevel();
    paintLevel(lvlWas);
    setLevelTip();
    lvl.classList.add('on');
    clearInterval(lvlTick);
    clearInterval(lvlTipTimer);
    lvlTick = setInterval(() => {
      const g = guestLevel();
      if (g && g !== lvlWas) lvlWas = g;
      paintLevel(lvlWas);
    }, 500);
    lvlTipTimer = setInterval(setLevelTip, 6800);
    startTips();
  }
  function lvlEnd() {
    clearInterval(lvlTick);
    clearInterval(lvlTipTimer);
    stopTips();
    lvl.classList.remove('on');
  }

  window.MPLoad = {
    wasm(p) {
      p.then(r => {
        if (!r.ok || !r.body) return;
        const enc = r.headers.get('Content-Encoding'), cl = +r.headers.get('Content-Length') || 0, raw = +r.headers.get('X-Raw-Length') || 0;
        S.dl.rawKnown = raw > 0 || (!enc && cl > 0);
        S.dl.total = raw || (!enc && cl) || EST_RAW;
        const rd = r.clone().body.getReader();
        (async () => {
          for (;;) {
            const {done,value} = await rd.read();
            if (done) break;
            S.dl.got += value.length;
            if (S.dl.got > S.dl.total) S.dl.total = Math.ceil(S.dl.got * 1.02);
          }
          if (!S.dl.rawKnown && S.dl.got) S.dl.total = S.dl.got;
          S.dl.done = true;
        })().catch(() => { S.dl.done = true; });
      }).catch(() => {});
      return p;
    },
    imgs(count,bytes) { S.img.count = count; S.img.bytes = bytes; },
    img(n) { S.img.n++; S.img.got += n; },
    snap() { S.snap = true; },
    snapBytes(got,total) { S.snap = true; S.snapGot = got; S.snapTotal = total; paint(); },
    dataDone() { S.data = true; },
    onLine(s) {
      if (/^\[boot\] wasm instantiated/.test(s)) { S.compiled = true; S.instAt = performance.now(); }
      else if (/^files: game probes /.test(s)) S.sub = 'Loading scripts & shaders';
      else if (/^files: virtual data\/menu\/menu\.txt ready/.test(s)) S.sub = 'Preparing main menu';
      else if (/^snap: (menu active|first restored frame)|^settings: menu mode|^RN_JUMP: menu active/.test(s)) { S.first = true; paint(); hideBoot(); }
      else if (/^\[gpu\] first frame on screen/.test(s)) {
        if (wantMovies || S.snap) { S.first = true; paint(); hideBoot(); }
        else { S.sub = S.sub || 'Initializing game engine'; setTimeout(() => { if (!bootGone) { S.first = true; paint(); hideBoot(); } }, 25000); }
      }
      else if (/^level load: start/.test(s)) { S.first = true; paint(); hideBoot(); lvlStart(); }
      else if (/^level load: done/.test(s)) lvlEnd();
      else if (window.gateStop?.test(s)) { hideBoot(); lvlEnd(); }
    }
  };
  startTips();
  timer = setInterval(paint, 120);
  paint();
})();`;

function isolated(response, noCache = false) {
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  if (noCache) headers.set("Cache-Control", "no-store");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function getAssetMap() {
  const cache = caches.default;
  const cached = await cache.match(MAP_CACHE_KEY);
  if (cached) return cached.json();

  const response = await fetch(ORIGIN + "/", {
    headers: { "Accept": "text/html", "User-Agent": "MP2-Cloudflare-Asset-Proxy/1.0" },
    redirect: "follow"
  });
  if (!response.ok) {
    throw new Error("Upstream homepage returned HTTP " + response.status);
  }

  const html = await response.text();
  const find = (pattern, label) => {
    const match = html.match(pattern);
    if (!match) throw new Error("Could not discover upstream " + label + " in maxpayne2.cc homepage");
    return "/" + match[0].replace(/^\/+/, "");
  };

  const map = {
    gameIndex: find(/game-files\.[a-f0-9]{8,64}\.json/i, "game-file index"),
    imageIndex: find(/img-files\.[a-f0-9]{8,64}\.json/i, "image index"),
    engineJs: find(/out\/maxpayne2\.[a-f0-9]{8,64}\.js/i, "engine JavaScript"),
    engineWasm: find(/out\/maxpayne2\.[a-f0-9]{8,64}\.wasm/i, "WebAssembly engine"),
    discoveredAt: new Date().toISOString()
  };

  await cache.put(MAP_CACHE_KEY, new Response(JSON.stringify(map), {
    headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=300" }
  }));
  return map;
}

function upstreamPath(path, map) {
  if (/^\/game-files(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return map.gameIndex;
  if (/^\/img-files(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return map.imageIndex;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.js$/i.test(path)) return map.engineJs;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.wasm$/i.test(path)) return map.engineWasm;
  return path;
}

function isProxyPath(path) {
  if (/^\/(game|img|movies|packs|snap)\//.test(path)) return true;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.(js|wasm)$/i.test(path)) return true;
  if (/^\/(game-files|img-files)(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return true;
  return ["/packs.tsv", "/snaps.json", "/game-z.json", "/save-files.json"].includes(path);
}

async function checkUpstream() {
  const map = await getAssetMap();
  const root = await fetch(ORIGIN + "/", { method: "HEAD" });
  const requestHead = (path) => fetch(ORIGIN + path, { method: "HEAD", redirect: "follow" });
  const [gameIndex, imageIndex, engineJs, engineWasm] = await Promise.all([
    fetch(ORIGIN + map.gameIndex),
    fetch(ORIGIN + map.imageIndex),
    requestHead(map.engineJs),
    requestHead(map.engineWasm)
  ]);

  let gameCount = null;
  let imageCount = null;
  let gameRange = null;
  if (gameIndex.ok) {
    const files = await gameIndex.json();
    gameCount = Array.isArray(files) ? files.length : null;
    if (Array.isArray(files) && files.length && typeof files[0][0] === "string") {
      const first = files[0][0].replace(/^\/+/, "");
      const range = await fetch(ORIGIN + "/game/" + first, {
        headers: { "Range": "bytes=0-1023" },
        redirect: "follow"
      });
      gameRange = {
        status: range.status,
        contentRange: range.headers.get("content-range"),
        bytes: Number(range.headers.get("content-length") || 0)
      };
      await range.body?.cancel();
    }
  }
  if (imageIndex.ok) {
    const files = await imageIndex.json();
    imageCount = Array.isArray(files) ? files.length : null;
  }

  return {
    upstream: ORIGIN,
    homepage: { status: root.status },
    gameIndex: { path: map.gameIndex, status: gameIndex.status, entries: gameCount },
    imageIndex: { path: map.imageIndex, status: imageIndex.status, entries: imageCount },
    engineJavaScript: { path: map.engineJs, status: engineJs.status, type: engineJs.headers.get("content-type") },
    engineWasm: { path: map.engineWasm, status: engineWasm.status, type: engineWasm.headers.get("content-type"), encoding: engineWasm.headers.get("content-encoding") },
    gameRange
  };
}


function pageResponse(original, html, status) {
  const headers = new Headers(original?.headers || {});
  for (const h of ["content-length", "content-encoding", "content-md5", "etag", "last-modified"]) headers.delete(h);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", "no-cache");
  return new Response(html, { status: status || original?.status || 200, headers });
}

function pageLinks() {
  return '<nav class="mp2-page-links" aria-label="Website pages">' +
    '<a href="/about/">About</a><a href="/guide.html">How to Play</a>' +
    '<a href="/privacy-policy/">Privacy Policy</a><a href="/terms-of-service/">Terms of Service</a>' +
    '<a href="/disclaimer/">Disclaimer</a><a href="/dmca/">DMCA / Copyright</a>' +
    '<a href="/contact/">Contact</a></nav>';
}

const PAGE_CSS = [
  ':root{color-scheme:dark}*{box-sizing:border-box}',
  'body.mp2-site{margin:0;background:#08090b;color:#e9e4d8;font:16px/1.7 system-ui,-apple-system,Segoe UI,sans-serif}',
  '.mp2-wrap{width:min(1040px,calc(100% - 36px));margin:0 auto}',
  '.mp2-top{border-bottom:1px solid #ffffff20;background:#0b0c0e}',
  '.mp2-top .mp2-wrap{min-height:64px;display:flex;align-items:center;justify-content:space-between;gap:20px}',
  '.mp2-brand{color:#f3efe6;text-decoration:none;font-weight:800;letter-spacing:.08em;text-transform:uppercase}',
  '.mp2-back{color:#e8a39b;text-decoration:none;font-size:14px}',
  '.mp2-content{padding:52px 0 64px}',
  '.mp2-content h1{font-size:clamp(32px,5vw,54px);line-height:1.05;letter-spacing:-.035em;color:#fff;margin:0 0 18px}',
  '.mp2-content h2{font-size:22px;color:#fff;margin:34px 0 8px}',
  '.mp2-content p,.mp2-content li{color:#bec0c5}',
  '.mp2-content a{color:#f08b7e;text-underline-offset:3px}',
  '.mp2-kicker{color:#e04a3d;font:700 12px/1.2 ui-monospace,monospace;letter-spacing:.2em;text-transform:uppercase}',
  '.mp2-lead{font-size:19px;line-height:1.6;color:#d5d3ce;max-width:760px}',
  '.mp2-panel{border:1px solid #ffffff20;background:#111316;padding:22px;border-radius:10px;margin:20px 0}',
  '.mp2-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin:24px 0}',
  '.mp2-card{border:1px solid #ffffff1c;background:#111316;padding:18px;border-radius:8px}',
  '.mp2-card h3{color:#fff;margin:0 0 7px;font-size:17px}',
  '.mp2-card p{margin:0;font-size:14px}',
  '.mp2-footer{border-top:1px solid #ffffff20;background:#050607;padding:28px 0 38px}',
  '.mp2-footer p{color:#888d95;font-size:13px;margin:16px 0 0}',
  '.mp2-page-links{display:flex;flex-wrap:wrap;gap:10px 22px}',
  '.mp2-page-links a{font-size:13px;color:#c8cbd0;text-decoration:none}',
  '.mp2-page-links a:hover{color:#fff;text-decoration:underline}',
  '.mp2-legal{max-width:820px}.mp2-legal h2{margin-top:30px}',
  '.mp2-hero-img{display:block;width:100%;height:auto;border:1px solid #ffffff25;border-radius:8px;margin-top:12px}',
  '@media(max-width:600px){.mp2-content{padding:34px 0 48px}.mp2-top .mp2-wrap{min-height:58px}.mp2-page-links{gap:10px 16px}}'
].join('');

function siteDocument(title, content, status) {
  const nav = pageLinks();
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<meta name="theme-color" content="#08090b"><meta name="robots" content="index,follow">' +
    '<title>' + title + ' | Max Payne 2 Browser</title>' +
    '<style>' + PAGE_CSS + '</style></head><body class="mp2-site">' +
    '<header class="mp2-top"><div class="mp2-wrap"><a class="mp2-brand" href="/">MAX PAYNE 2 BROWSER</a>' +
    '<a class="mp2-back" href="/">← Back to Game</a></div></header>' +
    '<main class="mp2-wrap mp2-content"><div class="mp2-legal">' + content + '</div></main>' +
    '<footer class="mp2-footer"><div class="mp2-wrap">' + nav +
    '<p>Independent fan project. Max Payne is a trademark of its respective owners. Not affiliated with or endorsed by Remedy Entertainment, Rockstar Games, or Take-Two Interactive.</p>' +
    '<p>Browser implementation and related code are separate from the original game and its assets.</p></div></footer></body></html>';
  return new Response(html, { status: status || 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" } });
}

function legalPage(path) {
  const pages = {
    "/about": ["About", '<span class="mp2-kicker">About the project</span><h1>Max Payne 2 Browser</h1>' +
      '<p class="mp2-lead">A browser-based fan project that makes the original PC experience playable in a modern web browser, without asking visitors to install a traditional desktop game client.</p>' +
      '<p>The browser implementation uses a WebAssembly build and a web host layer. The original game, story, characters, artwork, audio, names, and other franchise rights remain with their respective rights holders.</p>' +
      '<div class="mp2-panel"><h2>What you can do</h2><p>Play the single-player game, use keyboard and mouse or mobile touch controls, enter fullscreen, and use supported browser save features. Compatibility depends on your browser, device memory, graphics support, and storage availability.</p></div>' +
      '<h2>Project boundaries</h2><p>This is an independent fan and preservation project. It is not an official release, does not represent Remedy Entertainment, Rockstar Games, or Take-Two Interactive, and does not claim ownership of the original game or its assets.</p>' +
      '<p>Read the <a href="/guide.html">playing guide</a>, <a href="/privacy-policy/">Privacy Policy</a>, and <a href="/disclaimer/">Disclaimer</a>.</p>'],
    "/privacy-policy": ["Privacy Policy", '<span class="mp2-kicker">Last updated: December 25, 2026</span><h1>Privacy Policy</h1>' +
      '<p>This page explains the technical data involved when you use Max Payne 2 Browser.</p>' +
      '<h2>Accounts and information you submit</h2><p>The game page does not require an account, a profile, or payment details. This site does not currently provide a visitor registration form.</p>' +
      '<h2>Browser storage and game saves</h2><p>The browser implementation may use local browser storage, including the Origin Private File System (OPFS), for game saves and menu snapshots. It may also use the browser Cache API to retain a version-specific copy of the WebAssembly engine so later visits can reuse it. These items are stored by your browser on your device; they are not a cloud account or a server-side save service. You can clear site data in your browser settings. Browsers may also remove stored data when storage is under pressure, so persistence cannot be guaranteed.</p>' +
      '<h2>Operational requests</h2><p>The game page sends diagnostic POST requests to its own <code>/log</code> and <code>/progress</code> endpoints. This Worker currently acknowledges those requests with an empty HTTP 204 response and does not persist their submitted bodies. Cloudflare and network providers may nevertheless process ordinary connection and request metadata (such as IP address, request time, user agent, requested path, and security signals) to deliver and protect the service.</p>' +
      '<h2>Game content delivery</h2><p>Some game files are requested through this Worker from the upstream game host at <a href="https://maxpayne2.cc/">maxpayne2.cc</a>. That host and infrastructure providers may process requests according to their own policies.</p>' +
      '<h2>Cookies</h2><p>The game does not require a tracking or advertising cookie to play. Cloudflare or your browser may use technical storage or security mechanisms necessary to operate the service.</p>' +
      '<h2>Your choices</h2><p>You can clear this site’s browser storage and cache through your browser settings, or stop using the site. For questions, use the <a href="/contact/">Contact</a> page.</p>'],
    "/terms-of-service": ["Terms of Service", '<span class="mp2-kicker">Last updated: December 25, 2026</span><h1>Terms of Service</h1>' +
      '<p>By accessing this fan project, you agree to use it lawfully and not to interfere with the service, attempt unauthorized access, or misuse its infrastructure.</p>' +
      '<h2>Independent fan project</h2><p>Max Payne 2 Browser is an independent browser port and fan project. It is not produced, sponsored, or endorsed by Remedy Entertainment, Rockstar Games, or Take-Two Interactive. Max Payne and all original game materials remain the property of their respective owners.</p>' +
      '<h2>Availability and compatibility</h2><p>The site is provided as-is and may change, become unavailable, or fail on unsupported browsers or devices. Browser storage may be cleared by the browser or user. No uninterrupted service, save retention, or compatibility with every device is promised.</p>' +
      '<h2>Software and third-party rights</h2><p>The repository’s MIT license applies to the code covered by that license only. It does not grant rights to proprietary game binaries, artwork, audio, trademarks, or other game assets.</p>' +
      '<h2>Disclaimer of warranties</h2><p>To the extent permitted by applicable law, the service is provided without warranties of any kind. Nothing in these terms removes rights that cannot legally be excluded.</p>' +
      '<h2>Changes</h2><p>These terms may be updated when the service changes. The updated version will be published on this page with a revised date.</p>'],
    "/disclaimer": ["Disclaimer", '<span class="mp2-kicker">Important information</span><h1>Disclaimer</h1>' +
      '<p>Max Payne 2 Browser is an independent fan, technical, and preservation project. It is not affiliated with, authorized by, sponsored by, or endorsed by Remedy Entertainment, Rockstar Games, or Take-Two Interactive.</p>' +
      '<p>Max Payne, Max Payne 2: The Fall of Max Payne, related characters, logos, images, sound, music, story elements, and other franchise materials belong to their respective rights holders. The project does not claim ownership of those materials.</p>' +
      '<p>The repository’s MIT license applies to the project code covered by that license only. It does not cover or relicense proprietary game assets or binaries.</p>' +
      '<p>The browser experience depends on third-party browser features, device capabilities, storage availability, and network services. It is supplied as-is, and availability or compatibility is not guaranteed.</p>'],
    "/dmca": ["DMCA and Copyright", '<span class="mp2-kicker">Copyright requests</span><h1>DMCA / Copyright</h1>' +
      '<p>Respect for intellectual-property rights matters. This is an independent fan project and does not claim ownership of the original Max Payne franchise or its proprietary assets.</p>' +
      '<p>For a copyright or rights-related concern, send a report through the project’s <a href="https://github.com/developwithAhsan/max-payne-2-browser/issues">GitHub issue tracker</a> or the <a href="https://github.com/developwithAhsan">project maintainer’s GitHub profile</a>. Do not post confidential personal information publicly; use the platform’s private reporting route where appropriate.</p>' +
      '<h2>Information to include</h2><ul><li>Identify the copyrighted work or rights involved.</li><li>Provide the exact URL or file path you believe is infringing.</li><li>Explain your authority to act for the rights holder.</li><li>Include a good-faith statement and accurate contact details through an appropriate private channel.</li></ul>' +
      '<p>Reports will be reviewed and, where appropriate, the identified material or access to it may be restricted. This page does not represent that a formally designated DMCA agent has been registered.</p>'],
    "/contact": ["Contact", '<span class="mp2-kicker">Project support</span><h1>Contact</h1>' +
      '<p>For bug reports, compatibility issues, accessibility suggestions, and general project questions, use the public <a href="https://github.com/developwithAhsan/max-payne-2-browser/issues">GitHub Issues page</a>.</p>' +
      '<p>For source code and project history, visit <a href="https://github.com/developwithAhsan/max-payne-2-browser">the GitHub repository</a>. For copyright concerns, see the <a href="/dmca/">DMCA / Copyright page</a>.</p>' +
      '<p>No support email address is published on this site at present.</p>']
  };
  const key = path.replace(/\/+$/, "") || "/";
  const entry = pages[key];
  if (entry) return siteDocument(entry[0], entry[1]);
  if (key === "/terms-and-conditions") return siteDocument(pages["/terms-of-service"][0], pages["/terms-of-service"][1]);
  if (key === "/") return null;
  return null;
}

function notFoundPage() {
  return siteDocument("404 – Page Not Found",
    '<span class="mp2-kicker">404 error</span><h1>Page not found</h1><p class="mp2-lead">The page you requested does not exist or may have moved.</p><div class="mp2-panel"><a href="/">Return to the game</a></div>', 404);
}

const HOME_CSS = [
  'html,body{height:auto!important;min-height:100%;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior-y:auto!important}',
  'body{margin:0!important;background:#08090b!important;color:#e9e4d8!important}',
  '#game-stage{position:relative!important;display:block;width:100%;height:100vh;height:100svh;height:100dvh;min-height:320px;overflow:hidden;isolation:isolate;transform:translateZ(0);background:#000;z-index:1}',
  '#game-stage:fullscreen{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;z-index:2147483000!important;background:#000}',
  '#game-stage #screen{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain!important}',
  '#game-stage #boot,#game-stage #lvl,#game-stage #log,#game-stage #rotate,#game-stage #coi{position:absolute!important}',
  '#game-stage #boot,#game-stage #log,#game-stage #coi{inset:0!important}',
  '#game-stage #rotate{inset:0!important;width:100%!important;height:100%!important}',
  '#game-stage #lvl{left:50%!important;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px))!important}',
  '#game-stage #touch{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}',
  '#game-stage #fsguide{position:absolute!important;inset:0!important}',
  '#game-stage #hint,#game-stage #hintmk{position:absolute!important}',
  '#game-stage #mpff{position:absolute!important;inset:0!important}',
  '#game-stage #mp2-badge{position:absolute!important}',
  '#game-stage #mp2-drawer{position:absolute!important}',
  '#game-stage #touch[hidden]{display:none!important}',
  '#game-stage #touch .menu-bar .fs{display:none!important}',
  '#mp2-game-controls{position:absolute;z-index:260;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));display:flex;gap:7px;align-items:center}',
  '#mp2-game-controls button{width:40px;height:40px;display:grid;place-items:center;padding:0;border:1px solid #ffffff55;border-radius:7px;background:#08090bd9;color:#f3efe6;box-shadow:0 3px 14px #0009;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font:700 10px/1 system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;touch-action:manipulation}',
  '#mp2-game-controls button:hover,#mp2-game-controls button:focus-visible{border-color:#e04a3d;outline:2px solid #e04a3d;outline-offset:2px}',
  '#mp2-game-controls button svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
  '#mp2-touch-toggle{display:none!important}',
  'html[data-device="phone"] #mp2-touch-toggle,html[data-device="tablet"] #mp2-touch-toggle{display:grid!important;width:auto!important;min-width:68px!important;padding:0 8px!important}',
  '#mp2-cloudflare-panel{position:absolute;right:0;top:48px;width:min(280px,calc(100vw - 24px));padding:14px 16px;background:#101216f2;border:1px solid #ffffff35;border-left:3px solid #e04a3d;border-radius:8px;color:#d6d8dc;font:13px/1.5 system-ui,sans-serif;box-shadow:0 12px 30px #000b}',
  '#mp2-cloudflare-panel[hidden]{display:none}',
  '#mp2-fs-hint{position:absolute;z-index:255;left:50%;top:calc(env(safe-area-inset-top) + 58px);transform:translateX(-50%);max-width:calc(100% - 24px);padding:8px 13px;background:#08090be8;border:1px solid #ffffff35;border-radius:7px;color:#f3efe6;font:600 12px/1.35 system-ui,sans-serif;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}',
  '#mp2-fs-hint.on{opacity:1}',
  '#mp2-scroll-hint{display:none}',
  'html[data-device="phone"] #mp2-scroll-hint,html[data-device="tablet"] #mp2-scroll-hint{position:absolute;z-index:230;left:50%;bottom:max(7px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:7px;padding:5px 11px;border:1px solid #ffffff2a;border-radius:999px;background:linear-gradient(180deg,#08090b55,#08090bd9);color:#d9dadd;font:700 9px/1.2 system-ui,sans-serif;letter-spacing:.16em;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:ns-resize}',
  '#mp2-scroll-hint svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2}',
  '#game-stage:fullscreen #mp2-scroll-hint{display:none!important}',
  '#mp2-about{background:#090a0c;color:#e9e4d8;padding:64px 0 72px;border-top:1px solid #ffffff20}',
  '#mp2-about .wrap,#mp2-site-footer .wrap{width:min(1080px,calc(100% - 40px));margin:0 auto}',
  '#mp2-about .eyebrow{color:#e04a3d;font:700 11px/1.3 ui-monospace,monospace;letter-spacing:.22em;text-transform:uppercase}',
  '#mp2-about h1{font:800 clamp(32px,5vw,52px)/1.05 system-ui,sans-serif;letter-spacing:-.035em;color:#fff;margin:12px 0 16px}',
  '#mp2-about h2{font:750 23px/1.2 system-ui,sans-serif;color:#fff;margin:0 0 10px}',
  '#mp2-about p{max-width:780px;color:#bfc2c8;line-height:1.75}',
  '#mp2-about .intro{font-size:18px;color:#d6d8dc}',
  '#mp2-about .feature-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin:28px 0}',
  '#mp2-about .feature{padding:18px;border:1px solid #ffffff20;background:#111316;border-radius:8px}',
  '#mp2-about .feature h3{margin:0 0 7px;color:#fff;font:700 16px system-ui,sans-serif}',
  '#mp2-about .feature p{margin:0;font-size:13px}',
  '#mp2-about figure{max-width:760px;margin:28px 0}',
  '#mp2-about figure img{display:block;width:100%;height:auto;border:1px solid #ffffff25;border-radius:8px}',
  '#mp2-about figcaption{color:#888d95;font-size:12px;margin-top:7px}',
  '#mp2-about .about-links{display:flex;flex-wrap:wrap;gap:12px 20px;margin-top:22px}',
  '#mp2-about a{color:#f08b7e;text-underline-offset:3px}',
  '#mp2-site-footer{background:#050607;border-top:1px solid #ffffff20;padding:28px 0 42px}',
  '#mp2-site-footer .links{display:flex;flex-wrap:wrap;gap:12px 22px}',
  '#mp2-site-footer a{color:#c9cbd0;text-decoration:none;font:600 13px/1.4 system-ui,sans-serif}',
  '#mp2-site-footer a:hover{color:#fff;text-decoration:underline}',
  '#mp2-site-footer p{margin:18px 0 0;color:#828791;font:12px/1.6 system-ui,sans-serif}',
  '@media(max-width:520px){#mp2-game-controls{gap:5px}#mp2-game-controls button{width:36px;height:36px}#mp2-touch-toggle{min-width:62px!important}#mp2-about{padding:46px 0 52px}}',
  '@media(prefers-reduced-motion:reduce){#mp2-fs-hint{transition:none}}',
  "#game-stage #boot{display:flex;align-items:center;justify-content:center;padding:max(18px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));background:radial-gradient(ellipse at 50% 0%,#271514 0%,#101012 44%,#050506 100%);overflow:auto}",
  "#game-stage #boot .b-in{width:min(980px,100%);max-height:100%;margin:auto;text-align:left;padding:clamp(14px,2.5vw,26px);border:1px solid #ffffff20;border-radius:12px;background:linear-gradient(140deg,#151416f5,#0a0b0df7 72%);box-shadow:0 24px 80px #000b,inset 0 1px #ffffff12;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}",
  "#boot .boot-topline{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:14px;border-bottom:1px solid #ffffff1c;color:#aeb2bb;font:700 10px/1.2 ui-monospace,monospace;letter-spacing:.15em}",
  "#boot .boot-brand{color:#f4efe7;font-size:11px;letter-spacing:.19em}#boot .boot-brand i{margin-left:8px;color:#e04a3d;font-style:normal}",
  "#boot .boot-top-status{color:#838995;text-align:right}",
  "#boot .boot-hero{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(220px,.88fr);gap:clamp(16px,3vw,30px);align-items:center;padding:clamp(16px,2.5vw,26px) 0}",
  "#boot .boot-art{position:relative;min-width:0;aspect-ratio:16/9;overflow:hidden;border:1px solid #ffffff2a;border-radius:8px;background:#070708;box-shadow:0 12px 30px #0009}",
  "#boot .boot-art:before{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#06060812,#07080b18 50%,#07080b9c),linear-gradient(0deg,#050506b8,transparent 45%)}",
  "#boot .boot-art img{display:block;width:100%;height:100%;object-fit:cover;filter:contrast(1.06) saturate(.72);animation:boot-photo-drift 16s ease-in-out infinite alternate}",
  "#boot .boot-art span{position:absolute;left:14px;bottom:12px;z-index:2;color:#fff;font:800 11px/1.2 system-ui,sans-serif;letter-spacing:.24em;text-shadow:0 2px 6px #000}",
  "#boot .boot-eyebrow{color:#e04a3d;font:700 10px/1.3 ui-monospace,monospace;letter-spacing:.22em}",
  "#boot .boot-copy h1{margin:8px 0 0;color:#f4efe7;font:900 clamp(36px,6vw,62px)/.98 system-ui,sans-serif;letter-spacing:-.055em;text-transform:uppercase}",
  "#boot .boot-copy .b-sub{margin-top:12px;color:#e04a3d;font:800 12px/1.2 system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase}",
  "#boot .boot-copy p{margin:10px 0 0;color:#a6aab2;font:400 13px/1.55 system-ui,sans-serif}",
  "#boot .boot-flags{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}#boot .boot-flags span{padding:5px 7px;border:1px solid #ffffff20;border-radius:3px;color:#b8bbc1;font:700 9px/1.2 ui-monospace,monospace;letter-spacing:.08em}",
  "#boot .boot-progress{padding:15px 0 13px;border-top:1px solid #ffffff20;border-bottom:1px solid #ffffff20}",
  "#boot .boot-progress-head,#boot .boot-progress-foot{display:flex;justify-content:space-between;align-items:center;gap:10px}",
  "#boot .boot-progress-head{color:#f3efe6;font:800 12px/1.2 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase}",
  "#boot #b-percent{color:#e04a3d;font:900 20px/1 ui-monospace,monospace;font-variant-numeric:tabular-nums}",
  "#boot .b-barbox{height:9px;margin:12px 0 9px;border:1px solid #ffffff18;border-radius:99px;background:#ffffff0c;overflow:hidden;box-shadow:inset 0 1px 3px #000b}",
  "#boot #b-bar{height:100%;min-width:2px;border-radius:99px;background:linear-gradient(90deg,#7e1716,#e04a3d 62%,#ffb19b);box-shadow:0 0 15px #e04a3d8a;transform:scaleX(var(--p));transform-origin:left;transition:transform .22s linear;position:relative;overflow:hidden}",
  "#boot #b-bar:before{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(135deg,#ffffff24 0 5px,transparent 5px 12px);animation:boot-bar-stripes 1.2s linear infinite}",
  "#boot #b-bar:after{content:\"\";position:absolute;top:0;bottom:0;left:-32%;width:32%;background:linear-gradient(90deg,transparent,#fff9,transparent);animation:boot-bar-sheen 1.6s ease-in-out infinite}",
  "#boot .boot-progress-foot{color:#999fa8;font:600 10px/1.35 ui-monospace,monospace}#boot #b-hint{margin:0;min-height:0;color:#aeb2bb;font:600 10px/1.35 ui-monospace,monospace}",
  "#boot #b-num{white-space:nowrap;color:#d9dce0;font:700 10px/1.2 ui-monospace,monospace;font-variant-numeric:tabular-nums}",
  "#boot .boot-tip{position:relative;margin-top:15px;padding:13px 15px 14px;border:1px solid #ffffff1d;border-left:3px solid #e04a3d;border-radius:6px;background:linear-gradient(110deg,#ffffff09,#ffffff03);min-height:104px;overflow:hidden}",
  "#boot .boot-tip:after{content:\"\";position:absolute;right:-28px;bottom:-54px;width:120px;height:120px;border:1px solid #ffffff12;border-radius:50%;box-shadow:0 0 0 12px #ffffff05,0 0 0 24px #ffffff03;pointer-events:none}",
  "#boot .boot-tip-head{display:flex;justify-content:space-between;gap:12px;color:#e04a3d;font:800 9px/1.2 ui-monospace,monospace;letter-spacing:.2em}",
  "#boot .boot-tip-mark{color:#9298a2}#boot #b-tip-kind{color:#e9b1a8}",
  "#boot .boot-tip h2{margin:8px 0 3px;color:#f3efe6;font:800 16px/1.15 system-ui,sans-serif;letter-spacing:.01em}",
  "#boot .boot-tip p{position:relative;z-index:1;margin:0;max-width:740px;color:#b7bbc3;font:400 12px/1.5 system-ui,sans-serif}",
  "#boot .boot-foot{display:flex;justify-content:space-between;gap:10px;margin-top:13px;color:#737983;font:700 8px/1.3 ui-monospace,monospace;letter-spacing:.12em}",
  "#game-stage #lvl{left:50%!important;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px))!important;width:min(650px,calc(100% - 28px));min-width:0;padding:0;display:grid;grid-template-columns:158px minmax(0,1fr);gap:0;overflow:hidden;border:1px solid #ffffff30;border-radius:9px;border-left:3px solid #e04a3d;background:#0b0c0ef2;box-shadow:0 16px 48px #000b,0 0 30px #0008;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;transform:translate(-50%,12px);transition:opacity .2s ease,transform .2s ease}",
  "#game-stage #lvl.on{opacity:1;transform:translate(-50%,0)}",
  "#lvl .lvl-art{position:relative;min-height:176px;overflow:hidden;background:#08090b}",
  "#lvl .lvl-art img{display:block;width:100%;height:100%;position:absolute;inset:0;object-fit:cover;filter:brightness(.65) contrast(1.08) saturate(.7)}",
  "#lvl .lvl-art:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,#09090a1a,#0b0c0eab),linear-gradient(0deg,#0b0c0e99,transparent 70%)}",
  "#lvl .lvl-art-label{position:absolute;z-index:1;left:12px;bottom:11px;color:#f3efe6;font:800 9px/1.2 ui-monospace,monospace;letter-spacing:.17em}",
  "#lvl .lvl-main{min-width:0;padding:14px 16px 13px}",
  "#lvl .lvl-head{display:flex;justify-content:space-between;align-items:center;gap:10px}",
  "#lvl .lvl-head small{color:#e04a3d;font:800 9px/1.2 ui-monospace,monospace;letter-spacing:.18em}",
  "#lvl #lvl-time{color:#f3efe6;font:700 11px/1 ui-monospace,monospace;font-variant-numeric:tabular-nums}",
  "#lvl #lvl-name{display:block;margin:7px 0 3px;color:#fff;font:850 clamp(17px,2.4vw,22px)/1.08 system-ui,sans-serif;letter-spacing:.01em;text-transform:uppercase}",
  "#lvl .lvl-status{color:#9da3ac;font:500 10px/1.4 system-ui,sans-serif}",
  "#lvl .lvl-meter{height:4px;margin:10px 0 9px;overflow:hidden;border-radius:9px;background:#ffffff18}",
  "#lvl .lvl-meter i{display:block;width:38%;height:100%;background:linear-gradient(90deg,#831e1b,#e04a3d,#ffc0a8);border-radius:9px;animation:level-loading-sweep 1.5s ease-in-out infinite}",
  "#lvl .lvl-tip{padding-top:8px;border-top:1px solid #ffffff18}",
  "#lvl .lvl-tip span{color:#e04a3d;font:800 8px/1.2 ui-monospace,monospace;letter-spacing:.18em}",
  "#lvl .lvl-tip p{margin:4px 0 0;color:#bdc1c8;font:400 10px/1.4 system-ui,sans-serif}",
  "@keyframes boot-bar-stripes{to{background-position:24px 0}}@keyframes boot-bar-sheen{0%{left:-32%}65%,100%{left:110%}}@keyframes boot-photo-drift{to{transform:scale(1.055)}}@keyframes level-loading-sweep{0%{transform:translateX(-110%)}100%{transform:translateX(290%)}}",
  "@media(max-width:700px){#game-stage #boot .b-in{padding:13px;border-radius:8px}#boot .boot-hero{grid-template-columns:1fr;gap:13px;padding:14px 0}#boot .boot-art{max-height:190px}#boot .boot-copy h1{font-size:clamp(34px,10vw,48px)}#boot .boot-copy p{font-size:12px}#boot .boot-flags{margin-top:10px}#boot .boot-tip{min-height:0}#boot .boot-foot{font-size:7px}}",
  "@media(max-height:620px) and (min-width:701px){#game-stage #boot{padding:10px}#game-stage #boot .b-in{padding:13px;width:min(920px,100%)}#boot .boot-hero{padding:10px 0;gap:18px}#boot .boot-art{max-height:175px}#boot .boot-tip{min-height:0;margin-top:9px;padding:9px 12px}#boot .boot-progress{padding:10px 0}#boot .boot-foot{margin-top:8px}}",
  "@media(max-width:520px){#game-stage #lvl{grid-template-columns:96px minmax(0,1fr);width:calc(100% - 20px)}#lvl .lvl-art{min-height:158px}#lvl .lvl-main{padding:11px 12px}#lvl .lvl-tip p{font-size:9px}}",
  "@media(prefers-reduced-motion:reduce){#boot .boot-art img,#boot #b-bar:before,#boot #b-bar:after,#lvl .lvl-meter i{animation:none!important}#boot #b-bar{transition:none}}",
  '#game-stage #boot{z-index:500!important;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:max(22px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(22px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));overflow:hidden;background-color:#070b13;background-image:linear-gradient(180deg,rgba(2,5,11,.78) 0%,rgba(2,5,11,.56) 48%,rgba(2,5,11,.86) 100%),radial-gradient(ellipse at center,rgba(2,4,8,.14),rgba(2,4,8,.72) 82%),url("https://preview.redd.it/happy-20th-birthday-to-max-payne-2-the-fall-of-max-payne-2-v0-iyoes4wtx6ub1.jpg?width=640&crop=smart&auto=webp&s=04ef9b6119525ff78191e0d61caefcddace57b0b");background-position:center center;background-size:cover;background-repeat:no-repeat}',
  '#game-stage #boot .b-in{box-sizing:border-box;width:min(440px,100%);max-height:100%;margin:auto;padding:0;border:0;border-radius:0;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;text-align:center;color:#f4f6fa}',
  '#boot .boot-topline,#boot .boot-hero,#boot .boot-foot{display:none!important}',
  '#boot .boot-kicker{margin:0 0 10px;color:#c5ccd7;font:700 10px/1.4 ui-monospace,monospace;letter-spacing:.19em;text-transform:uppercase;text-shadow:0 2px 12px #000}',
  '#boot .boot-title{margin:0 0 22px;color:#f8f9fc;font:900 clamp(34px,5.2vw,52px)/1.05 system-ui,sans-serif;letter-spacing:.105em;text-align:center;text-shadow:0 3px 20px #000b}',
  '#boot .boot-title span{letter-spacing:.08em}',
  '#boot .boot-progress{display:flex;flex-direction:column;align-items:stretch;width:100%;margin:0;padding:0;border:0}',
  '#boot .boot-progress-head{display:contents}',
  '#boot #b-stage{display:none!important}',
  '#boot .b-barbox{order:1;box-sizing:border-box;width:100%;height:19px;margin:0;border:1px solid rgba(190,203,222,.48);border-radius:0;background:rgba(4,9,18,.55);box-shadow:none;overflow:hidden}',
  '#boot #b-bar{height:100%;min-width:0;border-radius:0;background:linear-gradient(90deg,#8f2931,#d7dce5);box-shadow:none;transition:transform .22s linear}',
  '#boot #b-bar:before,#boot #b-bar:after{display:none!important}',
  '#boot #b-percent{order:2;display:block;margin:12px 0 0;color:#e0e5ed;font:700 12px/1.2 ui-monospace,monospace;letter-spacing:.08em;font-variant-numeric:tabular-nums}',
  '#boot .boot-progress-foot{order:3;display:block;margin-top:12px;color:#8994a5;font:500 11px/1.4 system-ui,sans-serif;text-align:center}',
  '#boot #b-hint{display:block;margin:0;color:#929dad;font:500 11px/1.4 system-ui,sans-serif}',
  '#boot #b-num{display:none!important}',
  '#boot .boot-tip{display:flex;align-items:flex-start;justify-content:center;gap:7px;box-sizing:border-box;width:100%;min-height:48px;margin:28px auto 0;padding:0;border:0;border-radius:0;background:transparent;overflow:visible;text-align:left}',
  '#boot .boot-tip:after{display:none}',
  '#boot .boot-tip-icon{flex:0 0 auto;margin-top:1px;font:14px/1.4 system-ui,sans-serif}',
  '#boot .boot-tip-copy{max-width:390px;color:#9ba5b4}',
  '#boot .boot-tip-kind{display:none!important}',
  '#boot .boot-tip h2{display:block;margin:0;color:#a9b2c0;font:500 11px/1.45 system-ui,sans-serif;font-style:italic;letter-spacing:0;text-shadow:0 1px 8px #000}',
  '#boot .boot-tip h2:after{content:" —"}',
  '#boot .boot-tip p{display:block;margin:2px 0 0;color:#8d98a8;font:400 11px/1.5 system-ui,sans-serif;text-shadow:0 1px 8px #000}',
  '#game-stage #lvl{z-index:420!important;left:50%!important;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px))!important;display:block!important;box-sizing:border-box;width:min(440px,calc(100% - 28px));min-width:0;margin:0;padding:13px 15px 12px;overflow:hidden;border:1px solid rgba(225,231,241,.22);border-left:2px solid #b8444b;border-radius:3px;background:rgba(5,8,14,.88);box-shadow:0 8px 28px rgba(0,0,0,.42);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);opacity:0;transform:translate(-50%,10px);transition:opacity .18s ease,transform .18s ease}',
  '#game-stage #lvl.on{opacity:1;transform:translate(-50%,0)}',
  '#lvl .lvl-art{display:none!important}',
  '#lvl .lvl-main{min-width:0;padding:0!important}',
  '#lvl .lvl-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 6px}',
  '#lvl .lvl-head small{color:#c65a60;font:800 9px/1.2 ui-monospace,monospace;letter-spacing:.16em}',
  '#lvl #lvl-time{display:none!important}',
  '#lvl #lvl-name{display:block;margin:0 0 3px;color:#f2f4f8;font:800 16px/1.2 system-ui,sans-serif;letter-spacing:.01em;text-transform:uppercase}',
  '#lvl .lvl-status{color:#a4adbb;font:400 10px/1.4 system-ui,sans-serif}',
  '#lvl .lvl-meter{height:4px;margin:10px 0 0;border-radius:0;background:rgba(255,255,255,.17);overflow:hidden}',
  '#lvl .lvl-meter i{display:block;width:30%;height:100%;border-radius:0;background:#d9dfe8;animation:level-loading-sweep 1.8s linear infinite}',
  '#lvl .lvl-tip{display:none!important}',
  '@media(max-width:520px){#game-stage #boot{padding:18px}#game-stage #boot .b-in{width:min(390px,100%)}#boot .boot-title{font-size:clamp(32px,9vw,44px)}#boot .boot-tip{margin-top:23px}#game-stage #lvl{width:calc(100% - 22px);padding:12px 13px}}',
  '@media(max-height:540px){#game-stage #boot{padding:10px}#boot .boot-kicker{margin-bottom:6px}#boot .boot-title{margin-bottom:13px;font-size:clamp(28px,6vh,38px)}#boot .boot-progress-foot{margin-top:7px}#boot .boot-tip{margin-top:10px;min-height:0}}',
  '@media(prefers-reduced-motion:reduce){#boot #b-bar,#lvl .lvl-meter i{animation:none!important;transition:none!important}}"
].join('');


function rewriteEngineFetch(html) {
  const replacement = [
    'const MP_ENGINE_KEY = document.querySelector(\'meta[name="mp2-engine-key"]\')?.content || "";',
    'const MP_ENGINE_CACHE = "mp2-wasm-engine-v1";',
    'async function mpFetch(url, opts) {',
    '  const reqUrl = String(url);',
    '  const rangeHeader = opts?.headers instanceof Headers ? opts.headers.has("Range") : !!(opts?.headers && (opts.headers.Range || opts.headers.range));',
    '  const isEngine = /(?:^|\\/)out\\/maxpayne2\\.wasm(?:[?#]|$)/.test(reqUrl) && !rangeHeader;',
    '  let cache = null, cacheKey = "";',
    '  if (isEngine && MP_ENGINE_KEY && window.caches && typeof caches.open === "function") {',
    '    try {',
    '      cache = await caches.open(MP_ENGINE_CACHE);',
    '      cacheKey = new URL("/__mp2-engine-cache/" + encodeURIComponent(MP_ENGINE_KEY), location.origin).href;',
    '      const cached = await cache.match(cacheKey);',
    '      if (cached) {',
    '        window.MP_ENGINE_CACHE_HIT = true;',
    '        const hint = document.getElementById("b-hint");',
    '        if (hint) hint.textContent = "Restoring the saved engine from this browser";',
    '        return cached;',
    '      }',
    '    } catch (e) { cache = null; cacheKey = ""; }',
    '  }',
    '  for (let i = 0; ; i++) {',
    '    try {',
    '      const r = await fetch(url, opts);',
    '      if (r.ok && r.status === 200 && isEngine && cache && cacheKey) {',
    '        window.MP_ENGINE_CACHE_HIT = false;',
    '        try { cache.put(cacheKey, r.clone()).catch(() => {}); } catch (e) {}',
    '      }',
    '      if (r.ok || i === 3 || (r.status < 500 && r.status !== 408 && r.status !== 429)) return r;',
    '    } catch (e) { if (i === 3) throw e; }',
    '    await mpWait(i);',
    '  }',
    '}'
  ].join("\n");
  let replaced = false;
  const result = html.replace(/async function mpFetch\(url, opts\) \{[\s\S]*?\n\}/, function () {
    replaced = true;
    return replacement;
  });
  if (!replaced) console.error("mpFetch cache rewrite skipped: expected function not found");
  return result;
}

function rewriteHome(html, map) {
  html = rewriteEngineFetch(html);
  html = html.replace(/<section id="about" class="sr"[\s\S]*?<\/section>/i, "");
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>Play Max Payne 2 in Your Browser | Max Payne 2 Browser</title>");
  html = html.replace(/<div id="boot"[\\s\\S]*?<\\/div><\\/div>\\s*<div id="lvl"[\\s\\S]*?<\\/div>/i, `<div id="boot" role="status" aria-live="polite"><div class="b-in">
<div class="boot-kicker">MAX PAYNE 2 <span>· THE FALL OF MAX PAYNE</span></div>
<h1 class="boot-title">LOADING<span>...</span></h1>
<div class="boot-progress"><div class="boot-progress-head"><span id="b-stage">Downloading engine</span><strong id="b-percent">0%</strong></div><div class="b-barbox"><div id="b-bar"></div></div><div class="boot-progress-foot"><span id="b-hint">Preparing game files...</span><span id="b-num">0 MB / 160 MB</span></div></div>
<section class="boot-tip" aria-live="polite"><span class="boot-tip-icon" aria-hidden="true">💡</span><div class="boot-tip-copy"><span class="boot-tip-kind" id="b-tip-kind">BULLET TIME</span><h2 id="b-tip-title">Control the pace</h2><p id="b-tip">Bullet Time slows the action, giving you a little more time to line up a shot.</p></div></section>
</div></div>
<div id="lvl" role="status" aria-live="polite"><div class="lvl-main">
<div class="lvl-head"><small>MISSION LOADING</small><span id="lvl-time">00:00</span></div><b id="lvl-name">Preparing mission</b>
<div class="lvl-status" id="lvl-status">Preparing level data and resources</div><div class="lvl-meter"><i></i></div>
<div class="lvl-tip"><span id="lvl-tip-kind">FIELD NOTE</span><p id="lvl-tip-text">Keep the tab open while mission files are prepared.</p></div></div></div>`);
  html = html.replace(/<body>/i, '<body><main id="game-stage" aria-label="Max Payne 2 game">');
  html = html.replace(/\s*\/\/ Desktop: a click on the game takes the whole screen;[\s\S]*?\n\s*\}\);\n/, "\n");
  const engineKey = (map && map.engineWasm ? map.engineWasm : "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const head = '<meta name="mp2-engine-key" content="' + engineKey + '">' +
    '<style id="mp2-site-shell-css">' + HOME_CSS + '</style>' +
    '<script>(function(){try{window.MP_TOUCH_DISABLED=localStorage.getItem("mp2-touch-controls")==="off";}catch(e){window.MP_TOUCH_DISABLED=false;}try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});}catch(e){}})();</script>';
  html = html.replace("</head>", head + "</head>");
  const controls = [
    '<div id="mp2-game-controls" aria-label="Game and website controls">',
    '<button id="mp2-fullscreen" type="button" aria-label="Enter fullscreen" title="Fullscreen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>',
    '<button id="mp2-touch-toggle" type="button" aria-label="Toggle touch controls" aria-pressed="true">TOUCH ON</button>',
    '<button id="mp2-cloudflare" type="button" aria-expanded="false" aria-controls="mp2-cloudflare-panel" title="Cloudflare features">CF</button>',
    '<div id="mp2-cloudflare-panel" hidden><strong>Cloudflare-powered features</strong><br>This game is served through Cloudflare Workers. Additional Cloudflare features are planned for future updates.</div>',
    '</div><div id="mp2-fs-hint" role="status" aria-live="polite"></div>',
    '<div id="mp2-scroll-hint" aria-label="Swipe up here to scroll to the About section"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg><span>SWIPE UP FOR INFO</span></div>',
    '<script>(function(){var stage=document.getElementById("game-stage"),fs=document.getElementById("mp2-fullscreen"),hint=document.getElementById("mp2-fs-hint"),touch=document.getElementById("mp2-touch-toggle"),cf=document.getElementById("mp2-cloudflare"),panel=document.getElementById("mp2-cloudflare-panel");if(!stage||!fs)return;',
    'function touchOn(){return window.MP_TOUCH_DISABLED!==true;}function paintTouch(){if(!touch)return;var on=touchOn();touch.textContent=on?"TOUCH ON":"TOUCH OFF";touch.setAttribute("aria-pressed",String(on));}',
    'if(window.MP_DEVICE==="desktop"&&touch)touch.style.display="none";paintTouch();if(touch)touch.addEventListener("click",function(){var on=!touchOn();window.MP_TOUCH_DISABLED=!on;try{localStorage.setItem("mp2-touch-controls",on?"on":"off");}catch(e){}if(window.MPTouchControls)window.MPTouchControls.setEnabled(on);paintTouch();});',
    'function showHint(text){if(!hint)return;hint.textContent=text;hint.classList.add("on");clearTimeout(showHint.t);showHint.t=setTimeout(function(){hint.classList.remove("on");},5200);}',
    'var keyboardLocked=false,lastEsc=0;function unlockKeyboard(){try{if(navigator.keyboard&&navigator.keyboard.unlock)navigator.keyboard.unlock();}catch(e){}keyboardLocked=false;}',
    'async function enterFs(){try{if(!document.fullscreenElement){await stage.requestFullscreen({navigationUI:"hide"});try{if(navigator.keyboard&&navigator.keyboard.lock){await navigator.keyboard.lock(["Escape"]);keyboardLocked=true;}}catch(e){keyboardLocked=false;}showHint(keyboardLocked?"ESC once: Game Menu · ESC twice: Exit Fullscreen":"Use the fullscreen button to exit. ESC follows your browser’s normal fullscreen behavior.");}}catch(e){showHint("Fullscreen is not available in this browser.");}}',
    'function exitFs(){unlockKeyboard();if(document.fullscreenElement)document.exitFullscreen().catch(function(){});}',
    'fs.addEventListener("click",function(){if(document.fullscreenElement===stage)exitFs();else enterFs();});',
    'function paintFs(){var on=document.fullscreenElement===stage;fs.setAttribute("aria-label",on?"Exit fullscreen":"Enter fullscreen");fs.title=on?"Exit fullscreen":"Fullscreen";fs.innerHTML=on?\'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M4 15h5v5M20 15h-5v5"/></svg>\':\'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>\';if(!on)unlockKeyboard();}',
    'document.addEventListener("fullscreenchange",paintFs);paintFs();document.addEventListener("keydown",function(e){if(e.code!=="Escape"||!keyboardLocked||document.fullscreenElement!==stage)return;var now=performance.now();if(now-lastEsc<650){e.preventDefault();e.stopImmediatePropagation();lastEsc=0;exitFs();}else lastEsc=now;},true);',
    'if(cf&&panel){cf.addEventListener("click",function(){panel.hidden=!panel.hidden;cf.setAttribute("aria-expanded",String(!panel.hidden));});document.addEventListener("pointerdown",function(e){if(!panel.hidden&&!panel.contains(e.target)&&!cf.contains(e.target)){panel.hidden=true;cf.setAttribute("aria-expanded","false");}});}',
    'var ids=new Set(["touch","fsguide","hint","hintmk","mpff","mp2-badge","mp2-drawer","coi"]);var obs=new MutationObserver(function(records){for(var r of records)for(var n of r.addedNodes){if(n.nodeType===1&&ids.has(n.id)&&n.parentNode!==stage)stage.appendChild(n);}});obs.observe(document.body,{childList:true});',
    '})();</script>'
  ].join("");
  const about = [
    '</main><section id="mp2-about"><div class="wrap">',
    '<div class="eyebrow">Independent browser project</div><h1>Play Max Payne 2 in your browser</h1>',
    '<p class="intro">Experience the original PC game in a browser tab on supported desktop and mobile devices. The game area stays at the top; scroll below it to read about the project, controls, and site policies.</p>',
    '<figure><img src="/share.jpg" alt="Max Payne 2 browser project preview" loading="lazy" width="1200" height="630"><figcaption>Project preview from the existing website artwork.</figcaption></figure>',
    '<div class="feature-grid">',
    '<article class="feature"><h3>Original game experience</h3><p>The browser port is based on the original PC game code. The engine and gameplay remain separate from this website’s informational sections.</p></article>',
    '<article class="feature"><h3>Desktop controls</h3><p>Use your keyboard and mouse. During pointer-locked gameplay, the mouse wheel continues to switch weapons.</p></article>',
    '<article class="feature"><h3>Mobile touch controls</h3><p>Touch controls are enabled by default on phones and tablets. Use the TOUCH button in the game corner to switch them on or off.</p></article>',
    '<article class="feature"><h3>Browser storage</h3><p>Where supported, game saves, menu snapshots, and a version-specific engine cache can be retained locally by your browser.</p></article>',
    '</div>',
    '<h2>How to play</h2><p>Use a modern browser with WebAssembly, cross-origin isolation, and WebGPU or WebGL 2 support. On phones, rotate to landscape and use the on-screen touch HUD. Browser storage and device memory limits may affect loading and save availability.</p>',
    '<h2>About this project</h2><p>This is an independent fan and preservation project. It is not affiliated with Remedy Entertainment, Rockstar Games, or Take-Two Interactive. The original game and all associated intellectual property remain with their respective owners. The repository’s MIT license covers project code only, not proprietary game assets.</p>',
    '<div class="about-links"><a href="/guide.html">Read the playing guide</a><a href="/about/">About the project</a><a href="/privacy-policy/">Privacy Policy</a><a href="/terms-of-service/">Terms of Service</a></div>',
    '</div></section><footer id="mp2-site-footer"><div class="wrap"><nav class="links" aria-label="Footer navigation">',
    '<a href="/about/">About</a><a href="/guide.html">How to Play</a><a href="/privacy-policy/">Privacy Policy</a>',
    '<a href="/terms-of-service/">Terms &amp; Conditions</a><a href="/disclaimer/">Disclaimer</a><a href="/dmca/">DMCA / Copyright</a><a href="/contact/">Contact Us</a>',
    '</nav><p>Independent fan project. Max Payne is a trademark of its respective owners. Not affiliated with or endorsed by Remedy Entertainment, Rockstar Games, or Take-Two Interactive.</p><p>© 2026 Max Payne 2 Browser project. Project code is licensed separately; original game materials are not owned by this site.</p></div></footer>'
  ].join("");
  html = html.replace("</pre>", "</pre>" + controls + about);
  return html;
}

async function rewriteAssetText(response, transform) {
  if (!response.ok) return response;
  const source = await response.text();
  const output = transform(source);
  const headers = new Headers(response.headers);
  for (const h of ["content-length", "content-encoding", "etag", "last-modified"]) headers.delete(h);
  headers.set("Content-Type", "application/javascript; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(output, { status: response.status, headers });
}

function rewriteTouch(source) {
  source = source.replace(
    "const canFullscreen = typeof document.documentElement.requestFullscreen === 'function';",
    "const canFullscreen = typeof document.getElementById('game-stage')?.requestFullscreen === 'function';"
  );
  source = source.replace(
    "document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => {});",
    "document.getElementById('game-stage')?.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => {});"
  );
  source = source.replace(
    "if (canFullscreen) addEventListener('pointerup', onTouchFs, true);",
    "// Do not auto-enter fullscreen on arbitrary game taps; the dedicated page control owns fullscreen."
  );
  source = source.replace("root.id = 'touch';", "root.id = 'touch';\n  root.hidden = !!window.MP_TOUCH_DISABLED;");
  source = source.replace(
    "if (e.pointerType !== 'touch' && !forced) return;",
    "if (window.MP_TOUCH_DISABLED || (e.pointerType !== 'touch' && !forced)) return;"
  );
  source = source.replace(
    "const syncFull = () => root.classList.toggle('full', isFull());",
    "window.MPTouchControls = { setEnabled(value) { const enabled = !!value; window.MP_TOUCH_DISABLED = !enabled; root.hidden = !enabled; if (!enabled) dispatchTouch('reset'); try { localStorage.setItem('mp2-touch-controls', enabled ? 'on' : 'off'); } catch {} return enabled; }, isEnabled() { return !window.MP_TOUCH_DISABLED; } };\n  const syncFull = () => root.classList.toggle('full', isFull());"
  );
  return source;
}

function rewriteInput(source) {
  return source.replace(
    "canvas.addEventListener('wheel', e => { Atomics.add(H(), base + 4, e.deltaY < 0 ? 120 : -120); e.preventDefault(); }, { passive: false });",
    "canvas.addEventListener('wheel', e => { if (document.pointerLockElement !== canvas && !e.shiftKey) return; Atomics.add(H(), base + 4, e.deltaY < 0 ? 120 : -120); e.preventDefault(); }, { passive: false });"
  );
}


export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    const pathKey = path.length > 1 ? path.replace(/\/+$/, "") : path;
    if ((pathKey === "/" || path === "/") && request.method === "GET") {
      try {
        const [asset, map] = await Promise.all([
          env.ASSETS.fetch(request),
          getAssetMap().catch(() => null)
        ]);
        if (asset.ok) {
          const html = rewriteHome(await asset.text(), map);
          return isolated(pageResponse(asset, html, 200), true);
        }
        return isolated(asset);
      } catch (error) {
        console.error(JSON.stringify({ event: "home_page_rewrite_error", error: String(error) }));
        return isolated(new Response("Website page is temporarily unavailable", { status: 503 }));
      }
    }

    if (request.method === "GET" && ["/about", "/privacy-policy", "/terms-of-service", "/terms-and-conditions", "/disclaimer", "/dmca", "/contact"].includes(pathKey)) {
      const response = legalPage(pathKey);
      if (response) return isolated(response, true);
    }

    if (request.method === "GET" && path === "/touch.js") {
      try { return isolated(await rewriteAssetText(await env.ASSETS.fetch(request), rewriteTouch), true); }
      catch (error) { console.error(JSON.stringify({ event: "touch_asset_rewrite_error", error: String(error) })); }
    }
    if (request.method === "GET" && path === "/input.js") {
      try { return isolated(await rewriteAssetText(await env.ASSETS.fetch(request), rewriteInput), true); }
      catch (error) { console.error(JSON.stringify({ event: "input_asset_rewrite_error", error: String(error) })); }
    }

    // Serve the corrected byte-accurate loader before static assets.
    if (path === "/loading.js" && (request.method === "GET" || request.method === "HEAD")) {
      return isolated(new Response(request.method === "HEAD" ? null : LOADING_JS_OVERRIDE, {
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }
      }), true);
    }
    // The source tree's tools/ghost/exits.json is the same route map used by
    // web/serve.py at /route.json. Keep the fast-forward HUD available without
    // requiring a separate static upload.
    if (path === "/route.json" && request.method === "GET") {
      return isolated(Response.json(ROUTE_DATA, {
        headers: { "Cache-Control": "public, max-age=3600" }
      }));
    }

    // These endpoints are diagnostic/ledger sinks in the local Python server.
    // The public serverless build has no persistent log store, so acknowledge
    // writes cleanly rather than returning misleading 404s.
    if ((path === "/log" || path === "/progress") && request.method === "POST") {
      return isolated(new Response(null, { status: 204 }));
    }

    if (path === "/__mp2-proxy-check") {
      try {
        return isolated(Response.json(await checkUpstream()), true);
      } catch (error) {
        return isolated(Response.json({
          ok: false,
          upstream: ORIGIN,
          error: error instanceof Error ? error.message : String(error)
        }, { status: 502 }), true);
      }
    }

    // This Worker is configured with assets.run_worker_first = true.
    // Keep normal site files on the attached static-asset bundle; only game data
    // paths are proxied to the upstream game host.
    if (!isProxyPath(path)) {
      try {
        const asset = await env.ASSETS.fetch(request);
        if (asset.status === 404 && request.method === "GET" && (request.headers.get("accept") || "").includes("text/html")) {
          return isolated(notFoundPage(), true);
        }
        return isolated(asset);
      } catch (error) {
        console.error(JSON.stringify({ event: "static_asset_error", path, error: String(error) }));
        return isolated(new Response("Website asset binding is unavailable", { status: 500 }));
      }
    }

    try {
      const map = await getAssetMap();
      const targetPath = upstreamPath(path, map);
      const target = new URL(targetPath + url.search, ORIGIN);
      const headers = new Headers(request.headers);
      headers.delete("host");
      headers.delete("cookie");
      headers.delete("origin");
      headers.delete("referer");
      headers.set("User-Agent", "MP2-Cloudflare-Asset-Proxy/1.0");

      const upstreamRequest = new Request(target.toString(), {
        method: request.method,
        headers,
        redirect: "follow"
      });
      const upstream = await fetch(upstreamRequest);
      console.log(JSON.stringify({
        event: "asset_proxy",
        path,
        upstreamPath: targetPath,
        status: upstream.status,
        range: request.headers.get("range") || null
      }));
      return isolated(upstream, targetPath !== path);
    } catch (error) {
      console.error(JSON.stringify({
        event: "asset_proxy_error",
        path,
        error: error instanceof Error ? error.message : String(error)
      }));
      return isolated(Response.json({
        error: "Upstream game asset request failed",
        path,
        message: error instanceof Error ? error.message : String(error)
      }, { status: 502 }));
    }
  }
};