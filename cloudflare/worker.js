const ORIGIN = "https://maxpayne2.cc";
const ROUTE_DATA = {"03_First_Hospital":{"ldb":"03_First_Hospital.ldb","next":"04_Warehouse","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(hospital_end);","at":126695,"in":"::startroom::initialization.end_level"},"exit":["::morgue::camera4.start"],"send":["::morgue::camera4->FSM_StartTimer(cut);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(hospital_end);"],"why":"first hop; chain morgue::camera4.start -[@589346]-> morgue::camera4.cut -[@589676]-> morgue::camera4.fadeout -[@589742]-> morgue::camera4.stop -[@589431]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(hospital_end); @126695","ff":[{"name":"Cinematic 030","t":"::intensive::t_toggle_cine_030.t_activate","send":["::intensive::t_toggle_cine_030->FSM_StartTimer(1);","MaxPayne_GameMode->GM_ChangeMotionBlur(0.8,0xccffaa,0.4,1,2);","::intensive::t_toggle_cine_030->FSM_Send(start_030);"],"direct":["player->FSM_Send(030_starts);"],"why":"trigger handler replayed; chain intensive::t_toggle_cine_030.t_activate -[@625277]-> intensive::t_toggle_cine_030.start_030 -[@625099]-> player.030_starts sends mocap_cinematic_mode_on @15011"},{"name":"Cinematic 035","t":"::surgery_area::t_035.t_activate","send":["::outside::lightning_randomizer_parent::soundtrack_controller->FSM_Switch(max_inside);","player->FSM_Send(035_starts);","::intensive_outside::siren->FSM_Send(stop);","::surgery_area::t_035->FSM_Switch(normal);"],"direct":["player->FSM_Send(035_starts);"],"why":"trigger handler replayed; chain surgery_area::t_035.t_activate -[@181158]-> player.035_starts sends mocap_cinematic_mode_on @16705"},{"name":"Cinematic 040","t":"::surgery_area::t_rain01.t_activate","send":["::intensive_outside::rain->FSM_Send(stop);","::surgery_area::040_cine_control->FSM_Send(start);","::surgery_area::t_rain01->FSM_Switch(normal);"],"direct":["player->FSM_Send(040_starts);"],"why":"trigger handler replayed; chain surgery_area::t_rain01.t_activate -[@200370]-> surgery_area::040_cine_control.start -[@153589]-> player.040_starts sends mocap_cinematic_mode_on @17961"},{"name":"Cinematic 060","t":"::lobby::Trigger_00.t_activate","send":["player->FSM_Send(060_starts);","::lobby::Trigger_00->T_Enable(false);"],"direct":["player->FSM_Send(060_starts);"],"why":"trigger handler replayed; chain lobby::trigger_00.t_activate -[@147058]-> player.060_starts sends mocap_cinematic_mode_on @19206"}]},"04_Warehouse":{"ldb":"04_Warehouse.ldb","next":"05_First_Vodka","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end);","at":29475,"in":"player.140_ends"},"exit":["::backside::end_cine_safetrigger.t_activate"],"send":["::backside::end_cine_safetrigger->FSM_Send(activate);"],"direct":["player->FSM_Send(140_begins);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end);"],"why":"trigger handler replayed; chain backside::end_cine_safetrigger.t_activate -[@69376]-> backside::end_cine_safetrigger.activate -[@69255]-> player.140_begins -[@0]-> player.140_ends sends MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end); @29475","ff":[{"name":"Cinematic 100","t":"::hall01::t_cine.t_activate","send":["::hall01::t_cine->T_Enable(false);","::hall01::t_cine->FSM_StartTimer(1);","::hall01::TV_Button04->FSM_Send(start_show);","::hall01::TV_Button04->FSM_Send(toggle);","::hall01::t_cine->FSM_Send(cinematic_100);"],"direct":["::hall01::t_cine->FSM_Send(cinematic_100);"],"why":"trigger handler replayed; chain hall01::t_cine.t_activate -[@497014]-> hall01::t_cine.cinematic_100 sends mocap_cinematic_mode_on @496657"},{"name":"Cinematic 110","t":"::hall01::t_cinematic_110.t_activate","send":["::hall01::t_cinematic_110->T_Enable(false);","::hall01::t_cinematic_110->FSM_StartTimer(cine_timer);","::startroom::door_parent::d_door_to_yard::prefab::door->FSM_Send(Lock);"],"direct":["::hall01::t_cinematic_110->FSM_Send(cinematic_110);"],"why":"trigger handler replayed; chain hall01::t_cinematic_110.t_activate -[@505931]-> hall01::t_cinematic_110.cine_timer -[@506210]-> hall01::t_cinematic_110.cinematic_110 sends mocap_cinematic_mode_on @505267"},{"name":"Cinematic 130","t":"::workshop::t_cinematic_130.t_activate","send":["::workshop::t_cinematic_130->T_Enable(false);","::workshop::t_cinematic_130->FSM_Send(cinematic_130);","::hall_center::door_to_hall_center->FSM_Send(close);","::hall_center::prefab_door_panel02::prefab::panel->FSM_Send(switch_off);","::staircase::d_door_to_staircase::prefab::door->FSM_Send(Lock);","::workshop_storage::counter01->A_StopAll3DSounds(\"\");","MaxPayne_HUDMode->MPHM_FlashToColor(0x000000ff,0,0.1,0.5);"],"direct":["::workshop::t_cinematic_130->FSM_Send(cinematic_130);"],"why":"trigger handler replayed; chain workshop::t_cinematic_130.t_activate -[@291487]-> workshop::t_cinematic_130.cinematic_130 sends mocap_cinematic_mode_on @290540"},{"name":"Cinematic 135","t":"::hall01::t_cinematic_135.t_activate","send":["::hall01::t_cinematic_135->FSM_StartTimer(fade);","::hall01::t_cinematic_135->T_Enable(false);"],"direct":["::hall01::t_cinematic_135->FSM_Send(cinematic_135);"],"why":"trigger handler replayed; chain hall01::t_cinematic_135.t_activate -[@504257]-> hall01::t_cinematic_135.fade -[@505002]-> hall01::t_cinematic_135.cinematic_135 sends mocap_cinematic_mode_on @503165"}]},"05_First_Vodka":{"ldb":"05_First_Vodka.ldb","next":"06_First_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end);","at":826901,"in":"::startroom::Start_FSM.end"},"exit":["::17_endroom::end_trigger.t_activate"],"send":["player->FSM_Send(170_begins);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end);"],"why":"counter full: the line it sends on; chain 17_endroom::end_trigger.t_activate -[@138904]-> 17_endroom::end_counter.add -[@138718]-> player.170_begins -[@0]-> player.170_ends -[@37843]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end); @826901","ff":[{"name":"Cinematic 160","t":"::15_lobbybar::2nd_lobby_group_death_counter.start_cine160","send":["player->FSM_Send(160_begins);"],"direct":["player->FSM_Send(160_begins);"],"why":"counter full: the line it sends on; chain 15_lobbybar::2nd_lobby_group_death_counter.start_cine160 -[@94461]-> player.160_begins sends mocap_cinematic_mode_on @34641"}]},"06_First_Dream":{"ldb":"06_First_Dream.ldb","next":"07_Maxs_Apartment","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end);","at":278451,"in":"::StartRoom::End_controller.timer_3_fadeout"},"exit":["::10_Interrogation::Interrogation_Master.ondeath"],"send":["::10_Interrogation::Interrogation_Master->FSM_Send(touch);"],"direct":["::StartRoom::End_controller->FSM_StartTimer(timer_3_fadeout);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end);"],"why":"counter full: the line it sends on; chain 10_interrogation::interrogation_master.ondeath -[@21315]-> 10_interrogation::interrogation_master.touch -[@17831]-> 10_interrogation::interrogation_master.end_interrogation -[@21127]-> startroom::end_controller.timer_0 -[@277795]-> startroom::end_controller.timer_1 -[@277923]-> startroom::end_controller.timer_2 -[@278298]-> startroom::end_controller.timer_3_fadeout sends MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end); @278451","ff":[{"name":"Cinematic 190","t":"::10_Interrogation::Trigger_00.t_activate","send":["::10_Interrogation::Trigger_00->T_Enable(false);","::10_Interrogation::Interrogation_Master->FSM_StartTimer(01_cinematic_190);","player->C_RemoveAllWeapons(Empty);"],"direct":["::10_Interrogation::Interrogation_Master->FSM_StartTimer(01_cinematic_190);"],"why":"trigger handler replayed; chain 10_interrogation::trigger_00.t_activate -[@16245]-> 10_interrogation::interrogation_master.01_cinematic_190 sends mocap_cinematic_mode_on @18007"}]},"07_Maxs_Apartment":{"ldb":"07_Maxs_Apartment.ldb","next":"07_Maxs_Apartment_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end);","at":33420,"in":"player.242_ends"},"exit":["::End_Room01::t_speak.t_activate"],"send":["::End_Room01::t_speak->T_Enable(false);","player->FSM_Send(242_starts);"],"direct":["player->FSM_Send(242_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end);"],"why":"trigger handler replayed; chain end_room01::t_speak.t_activate -[@1017946]-> player.242_starts -[@0]-> player.242_ends sends MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end); @33420","ff":[{"name":"Cinematic 240","t":"::basement::t_janitor.t_activate","send":["::basement::t_janitor->T_Enable(false);","player->FSM_Send(240_starts);","::first_floor_corridor03::t_enemies->T_Enable(1);","::first_floor_corridor04::npc01_g0->FSM_Send(die);"],"direct":["player->FSM_Send(240_starts);"],"why":"trigger handler replayed; chain basement::t_janitor.t_activate -[@797570]-> player.240_starts sends mocap_cinematic_mode_on @32510"}]},"07_Maxs_Apartment_B":{"ldb":"07_Maxs_Apartment_B.ldb","next":"08_First_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end);","at":24719,"in":"::yard::fsm_end_messages.end"},"exit":["::yard::t_enemies02.ondeath"],"send":["::yard::fsm_end->FSM_StartTimer(end);"],"direct":["::yard::fsm_end_messages->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end);"],"why":"counter full: the line it sends on; chain yard::t_enemies02.ondeath -[@33404]-> yard::fsm_end.killed -[@89965]-> yard::fsm_end.end -[@90825]-> yard::fsm_end.end2 -[@91249]-> yard::fsm_end_messages.end sends MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end); @24719","ff":[{"name":"Cinematic 250","t":"::hall::t_hooker02.cinematic_250","send":["player->FSM_Send(250_starts);"],"direct":["player->FSM_Send(250_starts);"],"why":"first hop; chain hall::t_hooker02.cinematic_250 -[@383339]-> player.250_starts sends mocap_cinematic_mode_on @19797"}]},"08_First_Address_Unknown":{"ldb":"08_First_Address_Unknown.ldb","next":"09_Upper_East_Side","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end);","at":271200,"in":"::startroom::initialization.end_level"},"exit":["::monas_place::door::leftside_push.t_activate"],"send":["::monas_place::door->FSM_Send(Push_Leftside);","player->FSM_Send(320_starts);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end);"],"why":"trigger handler replayed; chain monas_place::door::leftside_push.t_activate -[@59698]-> player.320_starts -[@0]-> player.320_ends -[@18021]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end); @271200"},"09_Upper_East_Side":{"ldb":"09_Upper_East_Side.ldb","next":"10_Police_Station","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end);","at":247402,"in":"::startroom::initialization.end_level"},"exit":["::shaft2::elevator::t_cinematique.t_activate"],"send":["::shaft2::elevator::t_cinematique->FSM_Send(start);","::shaft2::elevator::t_cinematique->FSM_Switch(triggered);","::shaft2::elevator::camera1->FSM_Switch(teleported);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end);"],"why":"trigger handler replayed; chain shaft2::elevator::t_cinematique.t_activate -[@223981]-> shaft2::elevator::t_cinematique.start -[@223701]-> shaft2::elevator::camera1.start -[@222269]-> shaft2::elevator::camera1.cut -[@222804]-> player.360_starts -[@0]-> player.360_ends -[@43601]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end); @247402","ff":[{"name":"Cinematic 350","t":"::floor23::Mesh_03::Prefab_46::prefab::door::rightside_push.t_activate","send":["::floor23::pre_combat->FSM_Send(start);"],"direct":["player->FSM_Send(350_starts);"],"why":"first hop past door/switch hops; chain floor23::mesh_03::prefab_46::prefab::door::rightside_push.t_activate -[@147098]-> floor23::mesh_03::prefab_46::prefab::door.push_rightside -[@126726]-> floor23::mesh_03::prefab_46::prefab::door.leftside_opening -[@131403]-> floor23::mesh_03::prefab_46.pre_opened -[@125384]-> floor23::pre_combat.start -[@166170]-> floor23::pre_combat.fade -[@166293]-> player.350_starts sends mocap_cinematic_mode_on @42243"}]},"10_Police_Station":{"ldb":"10_Police_Station.ldb","next":"11_Second_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch( police_station_end );","at":31185,"in":"player.420_ends"},"exit":["::garage::t_end.t_activate"],"send":["::garage::t_end->T_Enable(false);","player->FSM_Send(420_starts);","::cells::e01->C_Hide(1);","::cells::e02->C_Hide(1);","::cells::e03->C_Hide(1);","::garage::e05->C_Hide(1);","::garage::e06->C_Hide(1);","::garage::e07->C_Hide(1);","::garage::enemy1->C_Hide(1);","::garage::enemy2->C_Hide(1);","::garage::enemy3->C_Hide(1);","::garage::enemy4->C_Hide(1);"],"direct":["player->FSM_Send(420_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch( police_station_end );"],"why":"trigger handler replayed; chain garage::t_end.t_activate -[@732841]-> player.420_starts -[@0]-> player.420_ends sends MaxPayne_GameMode->GM_SendMessageBatch( police_station_end ); @31185","ff":[{"name":"Cinematic 380","t":"::startroom::t_max_write_report.t_activate","send":["::startroom::t_max_write_report->T_Enable(0);","player->FSM_Send(380_starts);","::staircase::t_max_speak->T_Enable(0);","::interrogation01::t_lineup_not_yet->FSM_Switch(2);","::interrogation01::t_lineup_not_yet->T_Enable(false);"],"direct":["player->FSM_Send(380_starts);"],"why":"trigger handler replayed; chain startroom::t_max_write_report.t_activate -[@463114]-> player.380_starts sends mocap_cinematic_mode_on @21622"},{"name":"Cinematic 390","t":"::startroom::door::rightside_push.t_activate","send":["player->FSM_Send(390_starts);"],"direct":["player->FSM_Send(390_starts);"],"why":"first hop past door/switch hops; chain startroom::door::rightside_push.t_activate -[@398630]-> startroom::door.push_rightside -[@384390]-> startroom::fsm_door_cine_close.start_cine -[@383221]-> player.390_starts sends mocap_cinematic_mode_on @22918"},{"name":"Cinematic 400","t":"::cells::t_mona.t_activate","send":["::cells::t_mona->T_Enable(false);","::cells::t_mona->FSM_StartTimer(400_starts);","::interrogation01::h03->C_EnableShadow(1);","::cells::boozehound->A_StopAll3DSounds(\"Bip01 Head\");","::cells::boozehound->A_Play3DSound(police_station, dlg_1980, \"Bip01 Head\");","::cells::t_mona->FSM_StartTimer(2);","::cells::officer06->A_StopAll3DSounds(\"Bip01 Head\");","::cells::officer06->A_Play3DSound(police_station, dlg_2000, \"Bip01 Head\");","::cells::t_mona->FSM_StartTimer(3);","::cells::fsm_officer06_patrol->FSM_Send(patrol);","::cells::t_phone->FSM_Switch(off);","::cells02::officer05->A_StopAll3DSounds(\"Bip01 Head\");","::cells02::officer05->A_Play3DSound(police_station, dlg_2005, \"Bip01 Head\");"],"direct":["player->FSM_Send(400_starts);"],"why":"trigger handler replayed; chain cells::t_mona.t_activate -[@268921]-> cells::t_mona.400_starts -[@269624]-> player.400_starts sends mocap_cinematic_mode_on @24558"},{"name":"Cinematic 410","t":"::entrance_to_cells::t_bomb.t_activate","send":["player->FSM_Send(410_starts);","::entrance_to_cells::t_bomb->T_Enable(false);","::entrance_to_cells::t_phone02->FSM_Switch(1);","::entrance_to_cells::officer08->C_Hide(true);","::entrance_to_cells::officer08.AI->AI_EnableFeeling(false);","::entrance_to_cells::officer08.AI->AI_EnableSeeing(false);","::entrance_to_cells::officer08.AI->AI_EnableHearing(false);","::entrance_to_cells::officer08.AI->AI_AddCommand(ANIMATELOOPING, NOTHING, sit_idle_default);"],"direct":["player->FSM_Send(410_starts);"],"why":"trigger handler replayed; chain entrance_to_cells::t_bomb.t_activate -[@58559]-> player.410_starts sends mocap_cinematic_mode_on @28698"}]},"11_Second_Address_Unknown":{"ldb":"11_Second_Address_Unknown.ldb","next":"12_Condemned_Building","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_au_end);","at":56882,"in":"::startroom::initialization.end_level"},"exit":["::reception_area::t_end.t_activate"],"send":["player->FSM_Send(460_starts);","::reception_area::cleaner_boss->C_Hide(True);","::reception_area::t_end->T_Enable(false);","::reception_area::cleaner_boss->C_Hide(true);","::reception_area::cleaner_boss->C_RemoveAllWeapons(PumpShotgun);","::reception_area::cleaner_boss->C_SetCombatAnimations(true);","::reception_area::cleaner_boss->C_PickupWeapon(grenade);","::reception_area::cleaner_boss->C_PickupAmmo(grenade, 2);","::reception_area::cleaner_boss.AI->AI_SetTactic(Combat);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_au_end);"],"why":"trigger handler replayed; chain reception_area::t_end.t_activate -[@415975]-> player.460_starts -[@0]-> player.460_ends -[@26743]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(second_au_end); @56882","ff":[{"name":"Cinematic 440","t":"::noir_street_1::Prefab_163::prefab::door::rightside_push.t_activate","send":["player->FSM_Send(440_starts);"],"direct":["player->FSM_Send(440_starts);"],"why":"first hop past door/switch hops; chain noir_street_1::prefab_163::prefab::door::rightside_push.t_activate -[@226082]-> noir_street_1::prefab_163::prefab::door.push_rightside -[@210175]-> noir_street_1::prefab_163::prefab::door.leftside_opening -[@213648]-> noir_street_1::prefab_163.pre_opened -[@208873]-> player.440_starts sends mocap_cinematic_mode_on @25578"}]},"12_Condemned_Building":{"ldb":"12_Condemned_Building.ldb","next":"12_Condemned_Building_B","end":{"line":"Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);","at":177780,"in":"::7_b_corridor03::Mesh_01.t_activate"},"exit":["::7_b_corridor03::Mesh_01.t_activate"],"send":["Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);"],"force":["Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);"],"why":"trigger handler replayed; chain 7_b_corridor03::mesh_01.t_activate sends Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end); @177780"},"12_Condemned_Building_B":{"ldb":"12_Condemned_Building_B.ldb","next":"13_Construction_Site","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end);","at":15359,"in":"player.510_idle_at_end"},"exit":["::7_corridor_entrance::t_01.rightside_open"],"send":["player->FSM_Send(510_starts);"],"direct":["player->FSM_StartTimer(510_idle_at_end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end);"],"why":"first hop; chain 7_corridor_entrance::t_01.rightside_open -[@684566]-> player.510_starts -[@0]-> player.510_ends -[@14225]-> player.510_idle_at_end sends MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end); @15359"},"13_Construction_Site":{"ldb":"13_Construction_Site.ldb","next":"13_Construction_Site_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end);","at":149835,"in":"::StartRoom::start_FSM.end"},"exit":["::endroom::level_end.t_activate"],"send":["::endroom::level_end->T_Enable(false);","::endroom::level_end->FSM_StartTimer(delay);","::StartRoom::start_FSM->FSM_Send(end);"],"direct":["::StartRoom::start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end);"],"why":"trigger handler replayed; chain endroom::level_end.t_activate -[@157766]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end); @149835"},"13_Construction_Site_B":{"ldb":"13_Construction_Site_B.ldb","next":"13_Construction_Site_C","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end);","at":310108,"in":"::startroom::Start_FSM.end"},"exit":["::room12::end_trigger.t_activate"],"send":["::room12::end_trigger->T_Enable(false);","::startroom::Start_FSM->FSM_Send(end);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end);"],"why":"trigger handler replayed; chain room12::end_trigger.t_activate -[@310874]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end); @310108","ff":[{"name":"Cinematic 540","t":"::yard10::t_cinematic_540.t_activate","send":["::yard10::t_cinematic_540->T_Enable(false);","::yard10::t_cinematic_540->FSM_StartTimer(1);","::yard10::t_cinematic_540->FSM_Switch(mona_been_here);","player->FSM_Send(540_starts);","::yard10::Mesh_113->T_Enable(true);","::yard10::max_ragdoll->C_Hide(true);"],"direct":["player->FSM_Send(540_starts);"],"why":"trigger handler replayed; chain yard10::t_cinematic_540.t_activate -[@54424]-> player.540_starts sends mocap_cinematic_mode_on @27294"}]},"13_Construction_Site_C":{"ldb":"13_Construction_Site_C.ldb","next":"14_Second_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end);","at":105190,"in":"::Startroom::initialization.end"},"exit":["::second_yard::elevator::t_move.t_activate"],"send":["::yard_1::Max->FSM_Send(stop);","MaxPayne_GameMode->A_PlayMusic(04_choice);","::second_yard::e2.AI->AI_StopScripting();","::second_yard::e2.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point);","::second_yard::e2.AI->AI_AddCommand(STAND, NOTHING, \"\");","::second_yard::e4.AI->AI_StopScripting();","::second_yard::e4.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point01);","::second_yard::e4.AI->AI_AddCommand(STAND, NOTHING, \"\");","::last_hall::combat01::e1.AI->AI_StopScripting();","::last_hall::combat01::e1.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point02);","::last_hall::combat01::e1.AI->AI_AddCommand(STAND, NOTHING, \"\");","::last_hall::combat01::e3.AI->AI_StopScripting();","::last_hall::combat01::e3.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point);","::last_hall::combat01::e3.AI->AI_AddCommand(STAND, NOTHING, \"\");","::second_yard::elevator->DO_Animate(up);","::second_yard::elevator::t_move->FSM_Switch(up);","::second_yard::elevator::t_move->T_Enable(false);","::second_yard::elevator::t_move->FSM_StartTimer(1);","::second_yard::elevator::t_move->FSM_Switch(down);","::second_yard::elevator->DO_Animate(down);","::second_yard::elevator::t_move->T_Enable(false);","player->A_StopAll3DSounds(\"\");","player->A_Play3DSound(construction_site, dlg_1510_mona, \"\");","MaxPayne_GameMode->A_PlaySound(construction_site,dlg_1510_max);","player->FSM_Send(550_starts);"],"direct":["::Startroom::initialization->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end);"],"why":"trigger handler replayed; chain second_yard::elevator::t_move.t_activate -[@206733]-> player.550_starts -[@0]-> player.550_ends -[@25991]-> startroom::initialization.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end); @105190"},"14_Second_Dream":{"ldb":"14_Second_Dream.ldb","next":"15_Second_Hospital","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end);","at":44340,"in":"::15_endroom::Big_trigger.06_exit"},"exit":["::15_endroom::Trigger_01.t_activate"],"send":["::15_endroom::Trigger_01->T_Enable(false);","::15_endroom::Big_trigger->A_StopAll3DSounds(\"\");","::15_endroom::Trigger_01->FSM_StartTimer(timer_0);","::15_endroom::Trigger_01->FSM_StartTimer(timer_1);","::15_endroom::Trigger_01->FSM_StartTimer(timer_2);","::15_endroom::Trigger_01->FSM_StartTimer(timer_3);","::15_endroom::Trigger_01->FSM_StartTimer(timer_4);","::15_endroom::Big_trigger->FSM_StartTimer(pausealltimers);"],"direct":["::15_endroom::Big_trigger->FSM_StartTimer(06_exit);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end);"],"why":"trigger handler replayed; chain 15_endroom::trigger_01.t_activate -[@41699]-> 15_endroom::trigger_01.timer_4 -[@42175]-> 15_endroom::big_trigger.03_shoot -[@43599]-> 15_endroom::big_trigger.04_shoot2 -[@43875]-> 15_endroom::big_trigger.05_stopshooting -[@44234]-> 15_endroom::big_trigger.06_exit sends MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end); @44340"},"15_Second_Hospital":{"ldb":"15_Second_Hospital.ldb","next":"16_Second_Vodka","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end);","at":75264,"in":"::startroom::initialization.end_level"},"exit":["::garage::end_trigger.t_activate"],"send":["::garage::Mesh_23::Mesh_22::camera1->FSM_Send(start);","::garage::end_trigger->T_Enable(false);","::garage::commando_5->C_Hide(true);","::garage::commando_5->C_SetCombatAnimations(true);","::garage::commando_5->C_RemoveAllWeapons(MP5);","::garage::commando_5->C_PickupWeapon(grenade);","::garage::commando_5->C_PickupAmmo(grenade, 2);","::garage::commando_5.AI->AI_SetTactic(CoverCombat);","::garage::commando_5.AI->AI_SetTarget(PLAYER_GROUP);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end);"],"why":"trigger handler replayed; chain garage::end_trigger.t_activate -[@124569]-> garage::mesh_23::mesh_22::camera1.start -[@85664]-> garage::mesh_23::mesh_22::camera1.cut -[@86364]-> garage::mesh_23::mesh_22::camera1.door -[@86506]-> garage::mesh_23::mesh_22::camera1.last_timer -[@86594]-> garage::end_cine_control.stop -[@85051]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end); @75264"},"16_Second_Vodka":{"ldb":"16_Second_Vodka.ldb","next":"17_Crackhouse","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end);","at":1225453,"in":"::startroom::Start_FSM.end"},"exit":["::15_back::Prefab_94::prefab::collision01.ondeath"],"send":["::16_office::camera1->FSM_Send(start);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end);"],"why":"counter full: the line it sends on; chain 15_back::prefab_94::prefab::collision01.ondeath -[@74022]-> 16_office::end_death_counter.add -[@368020]-> 16_office::end_death_counter.delay -[@368205]-> 16_office::camera1.start -[@394580]-> 16_office::camera1.cut -[@395348]-> 16_office::camera2.start -[@393695]-> 16_office::camera2.cut -[@394184]-> 16_office::camera3.start -[@393021]-> 16_office::camera3.cut -[@393532]-> 16_office::camera4.start -[@392575]-> 16_office::camera4.cut -[@392896]-> 16_office::camera5.start -[@391947]-> 16_office::camera5.cut -[@392272]-> 16_office::camera5.stop -[@392095]-> 16_office::camera5.fade_delay -[@392452]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end); @1225453"},"17_Crackhouse":{"ldb":"17_Crackhouse.ldb","next":"18_Gognittis_Lot","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end);","at":35919,"in":"player.630_ends"},"exit":["::alley_last05::Max_in_out_state::trigger_out.t_activate"],"send":["::alley_last03::fsm_end->FSM_Send(check);"],"direct":["player->FSM_Send(630_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end);"],"why":"first hop past door/switch hops; chain alley_last05::max_in_out_state::trigger_out.t_activate -[@382209]-> alley_last05::max_in_out_state.out -[@381681]-> alley_last05::max_in_out_state.max_went_in -[@381025]-> alley_last03::fsm_end.check -[@179009]-> alley_last03::fsm_end.end -[@179195]-> player.630_starts -[@0]-> player.630_ends sends MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end); @35919","ff":[{"name":"Cinematic 620","t":"::StartRoom_cine::t_cine.t_activate","send":["::StartRoom_cine::t_cine->T_Enable(false);","player->FSM_Send(620_starts);"],"direct":["player->FSM_Send(620_starts);"],"why":"trigger handler replayed; chain startroom_cine::t_cine.t_activate -[@561113]-> player.620_starts sends mocap_cinematic_mode_on @35022"}]},"18_Gognittis_Lot":{"ldb":"18_Gognittis_Lot.ldb","next":"19_Third_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end);","at":929070,"in":"::startroom::start_fsm.end"},"exit":["::Backstreet::rain_street.open"],"send":["::end_room::camera2->FSM_Send(start);"],"direct":["::startroom::start_fsm->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end);"],"why":"first hop; chain backstreet::rain_street.open -[@1823762]-> end_room::camera2.start -[@861895]-> end_room::camera2.cut -[@862490]-> end_room::camera3.start -[@860049]-> end_room::camera3.cut -[@860900]-> end_room::camera3.stop -[@860492]-> end_room::camera3.end_delay -[@860959]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end); @929070"},"19_Third_Address_Unknown":{"ldb":"19_Third_Address_Unknown.ldb","next":"20_Third_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(third_au_end);","at":489383,"in":"::monas_place::camera3.stop"},"exit":["::backdrops_vortex::backdrop::Mesh_01::fire02::fire_large.down"],"send":["::monas_place::camera3->FSM_Send(stop);"],"direct":["::monas_place::camera3->FSM_Send(stop);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(third_au_end);"],"why":"first hop; chain backdrops_vortex::backdrop::mesh_01::fire02::fire_large.down -[@702770]-> monas_place::camera3.stop sends MaxPayne_GameMode->GM_SendMessageBatch(third_au_end); @489383"},"20_Third_Dream":{"ldb":"20_Third_Dream.ldb","next":"21_The_Manor","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end);","at":18856,"in":"player.700_ends"},"exit":["::10_end_corridor::Trigger_00.t_activate"],"send":["player->FSM_Send(700_starts);"],"direct":["player->FSM_Send(700_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end);"],"why":"trigger handler replayed; chain 10_end_corridor::trigger_00.t_activate -[@20368]-> player.700_starts -[@0]-> player.700_ends sends MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end); @18856"},"21_The_Manor":{"ldb":"21_The_Manor.ldb","next":"21_The_Manor_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(manor_end);","at":144094,"in":"::startroom::Start_FSM.end"},"exit":["::backyard::Max_in_out_state::trigger_out.t_activate"],"send":["::backyard::end_trigger->FSM_StartTimer(end_timer);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(manor_end);"],"why":"counter full: the line it sends on; chain backyard::max_in_out_state::trigger_out.t_activate -[@349004]-> backyard::max_in_out_state.out -[@348508]-> backyard::max_in_out_state.max_went_in -[@347754]-> backyard::end_trigger.add -[@349147]-> backyard::end_trigger.end_timer -[@349423]-> player.740_begins -[@0]-> player.740_ends -[@47988]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(manor_end); @144094","ff":[{"name":"Cinematic 720","t":"::entrance::manor_explosive2::prefab::detonator.ondeath","send":["player->FSM_Send(720_begins);"],"direct":["player->FSM_Send(720_begins);"],"why":"counter full: the line it sends on; chain entrance::manor_explosive2::prefab::detonator.ondeath -[@1546607]-> right_smallyard::total_group_death_counter_for_yard_cinematic.add -[@1440800]-> right_smallyard::total_group_death_counter_for_yard_cinematic.delay -[@1441074]-> player.720_begins sends mocap_cinematic_mode_on @46454"}]},"21_The_Manor_B":{"ldb":"21_The_Manor_B.ldb","next":null,"end":{"line":"::end_combat::end_message_machine->FSM_Send(start_end_sequence);","at":193972,"in":"::end_combat::shake_dummy1::shake_dummy2::end_camera8.stop"},"exit":["::end_combat::basket2::hole_intact.ondeath"],"send":["::end_combat::cinematic_start_safetrigger->FSM_Send(start_end_cinematic);"],"direct":["::end_combat::shake_dummy1::shake_dummy2::end_camera8->FSM_Send(stop);"],"force":["::end_combat::end_message_machine->FSM_Send(start_end_sequence);"],"why":"counter full: the line it sends on; chain end_combat::basket2::hole_intact.ondeath -[@255478]-> end_combat::cinematic_start_safetrigger.start_end_cinematic -[@260099]-> end_combat::end_camera1.start -[@208688]-> end_combat::end_camera1.cut -[@209381]-> end_combat::end_camera2.start -[@209663]-> end_combat::end_camera2.cut -[@210059]-> end_combat::end_camera3.start -[@204585]-> end_combat::end_camera3.cut -[@204811]-> end_combat::end_camera4.start -[@196063]-> end_combat::end_camera4.cut -[@196634]-> end_combat::end_camera5.start -[@195683]-> end_combat::end_camera5.cut -[@195871]-> end_combat::end_camera6.start -[@201856]-> end_combat::end_camera6.cut -[@202600]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.start -[@193733]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.cut -[@194166]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.stop sends ::end_combat::end_message_machine->FSM_Send(start_end_sequence); @193972"}};
const MAP_CACHE_KEY = new Request("https://mp2-proxy-internal.invalid/v1/asset-map");
const LOADING_JS_OVERRIDE = String.raw`// Loading experience for the browser shell. Progress reflects real engine and game startup signals.
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const boot = $('boot'), lvl = $('lvl');
  if (!boot || !lvl) return;

  const t0 = performance.now();
  const EST_RAW = window.RN_RAW || 160 * 1048576;
  const S = {
    dl:{got:0,total:0,done:false,rawKnown:false},
    compiled:false,instAt:0,startAt:0,
    img:{n:0,count:0,got:0,bytes:0},
    snap:false,snapGot:0,snapTotal:0,data:false,first:false,sub:''
  };
  // Weighted phases: engine download 55%, engine compile 10%, game data 20%, first startup 15%.
  // Each value is sourced from the game's real loader hooks; no timed/demo progress is used.
  const ST = [
    ['dl','Preparing game files...'],
    ['compile','Starting game engine...'],
    ['data','Loading game resources...'],
    ['start','Almost there...']
  ];
  const wantMovies = new URLSearchParams(location.search).get('movies') === '1';
  const stageEl = $('b-stage');
  const percentEl = $('b-percent');
  const barEl = $('b-bar');
  const hintEl = $('b-hint');
  const etaEl = $('b-eta');
  const trackEl = document.querySelector('.track');
  const tipText = $('b-tip');
  let timer = 0, bootGone = false, tipTimer = 0, tipIndex = -1, rainFrame = 0;

  const tips = [
    'Shootdodge through doorways to get the first shot on waiting enemies.',
    'Kills made in Bullet Time help you keep it going. Stay aggressive.',
    'Painkillers heal over time, so take them before you are nearly down.',
    'Reload before entering a new room.',
    'Listen to enemies talking. They often give away their position.'
  ];

  function setTip(index) {
    if (!tips.length || !tipText) return;
    tipIndex = (index + tips.length) % tips.length;
    tipText.textContent = tips[tipIndex];
  }
  function nextTip() { setTip(tipIndex + 1); }
  function startTips() {
    if (tipTimer) return;
    setTip(0);
    tipTimer = setInterval(nextTip, 4000);
  }
  function stopTips() {
    clearInterval(tipTimer);
    tipTimer = 0;
  }

  const frac = () => {
    const f = {};
    f.dl = S.dl.total ? Math.min(1, S.dl.got / S.dl.total) : 0;
    f.compile = S.compiled ? 1 : S.dl.done ? .5 : 0;
    f.data = S.data ? 1
      : S.snapTotal ? Math.min(.97, S.snapGot / S.snapTotal)
      : S.snap ? .5
      : S.img.bytes ? Math.min(.97, S.img.got / S.img.bytes) : 0;
    f.start = S.first ? 1
      : S.instAt ? 1 - Math.exp(-(performance.now() - S.instAt) / 6000) : 0;
    return f;
  };
  const clock = n => {
    n = Math.max(0,Math.ceil(n));
    const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), s = n % 60;
    if (h) return h + ' hr ' + m + ' min left';
    if (m) return m + ' min ' + s + ' sec left';
    return s + ' sec left';
  };
  const elapsedClock = n => {
    n = Math.max(0,Math.floor(n));
    return String(Math.floor(n / 60)).padStart(2,'0') + ':' + String(n % 60).padStart(2,'0');
  };

  function overallProgress(f) {
    return Math.max(0,Math.min(1,
      f.dl * .55 +
      f.compile * .10 +
      f.data * .20 +
      f.start * .15
    ));
  }

  function paint() {
    if (bootGone) return;
    const f = frac();
    const cur = ST.find(([key]) => f[key] < 1) || ST[3];
    const key = cur[0];
    let label = cur[1];
    if (key === 'start' && !S.startAt) S.startAt = performance.now();
    if (key === 'data' && S.snap) label = 'Restoring saved game data...';
    if (key === 'start' && S.sub) label = S.sub;

    const progress = overallProgress(f);
    const percent = Math.floor(progress * 100);
    const elapsed = (performance.now() - t0) / 1000;
    const startElapsed = S.startAt ? (performance.now() - S.startAt) / 1000 : 0;

    if (barEl) barEl.style.width = percent + '%';
    if (stageEl) stageEl.textContent = label;
    if (percentEl) percentEl.textContent = percent + '%';
    if (trackEl) trackEl.setAttribute('aria-valuenow',String(percent));
    if (hintEl) hintEl.textContent = key === 'start'
      ? 'Startup time ' + elapsedClock(startElapsed)
      : 'Elapsed ' + elapsedClock(elapsed);

    if (etaEl) {
      if (elapsed > 2 && progress > .015 && progress < .995) {
        etaEl.textContent = clock((elapsed / progress) * (1 - progress));
      } else if (progress >= .995) {
        etaEl.textContent = 'Almost ready';
      } else {
        etaEl.textContent = 'Calculating time...';
      }
    }
    boot.dataset.stage = key;
  }

  function hideBoot() {
    if (bootGone) return;
    bootGone = true;
    clearInterval(timer);
    stopTips();
    if (rainFrame) cancelAnimationFrame(rainFrame);
    boot.classList.add('off');
    setTimeout(() => { boot.style.display = 'none'; }, 420);
  }

  // Subtle rain overlay, matching the supplied reference. It stops as soon as the boot screen ends.
  function startRain() {
    const canvas = $('rain');
    if (!canvas || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0;
    const drops = Array.from({length:110},() => ({
      x:Math.random(),y:Math.random(),speed:.008 + Math.random() * .012
    }));
    const resize = () => {
      w = canvas.width = Math.max(1,window.innerWidth);
      h = canvas.height = Math.max(1,window.innerHeight);
    };
    resize();
    window.addEventListener('resize',resize,{passive:true});
    const draw = () => {
      if (bootGone) return;
      ctx.clearRect(0,0,w,h);
      ctx.strokeStyle = 'rgba(190,205,215,.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const d of drops) {
        d.y = (d.y + d.speed) % 1;
        const x = d.x * w, y = d.y * h;
        ctx.moveTo(x,y);
        ctx.lineTo(x - 3,y + 18);
      }
      ctx.stroke();
      rainFrame = requestAnimationFrame(draw);
    };
    rainFrame = requestAnimationFrame(draw);
  }

  // Mission overlay: only the mission title, status, and one simple bar remain.
  let lvlTick = 0, lvlSince = 0, lvlWas = '';
  const NAME = id => id ? id.replace(/^\d+_/,'').replace(/_[BC]$/,'').replace(/_/g,' ').replace(/\bMaxs\b/,"Max's") : '';
  const guestLevel = () => { try { return window.MPFF?.read?.()?.level || ''; } catch { return ''; } };
  const lvlName = $('lvl-name'), lvlStatus = $('lvl-status');
  function paintLevel(name) {
    if (lvlName) lvlName.textContent = name ? NAME(name) : 'Preparing mission';
    const elapsed = (performance.now() - lvlSince) / 1000;
    if (lvlStatus) lvlStatus.textContent = elapsed > 40
      ? 'This mission is taking longer than usual. Keep the tab open while it finishes.'
      : 'Preparing level data and resources';
  }
  function lvlStart() {
    lvlSince = performance.now();
    lvlWas = new URLSearchParams(location.search).get('level') || guestLevel();
    paintLevel(lvlWas);
    lvl.classList.add('on');
    clearInterval(lvlTick);
    lvlTick = setInterval(() => {
      const g = guestLevel();
      if (g && g !== lvlWas) lvlWas = g;
      paintLevel(lvlWas);
    },500);
  }
  function lvlEnd() {
    clearInterval(lvlTick);
    lvl.classList.remove('on');
  }

  window.MPLoad = {
    wasm(p) {
      p.then(r => {
        if (!r.ok || !r.body) return;
        const enc = r.headers.get('Content-Encoding');
        const cl = +r.headers.get('Content-Length') || 0;
        const raw = +r.headers.get('X-Raw-Length') || 0;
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
      if (/^\[boot\] wasm instantiated/.test(s)) {
        S.compiled = true;
        S.instAt = performance.now();
      } else if (/^files: game probes /.test(s)) {
        S.sub = 'Loading scripts & shaders...';
      } else if (/^files: virtual data\/menu\/menu\.txt ready/.test(s)) {
        S.sub = 'Preparing main menu...';
      } else if (/^snap: (menu active|first restored frame)|^settings: menu mode|^RN_JUMP: menu active/.test(s)) {
        S.first = true;
        paint();
        hideBoot();
      } else if (/^\[gpu\] first frame on screen/.test(s)) {
        if (wantMovies || S.snap) {
          S.first = true;
          paint();
          hideBoot();
        } else {
          S.sub = S.sub || 'Initializing game engine...';
          setTimeout(() => {
            if (!bootGone) {
              S.first = true;
              paint();
              hideBoot();
            }
          },25000);
        }
      } else if (/^level load: start/.test(s)) {
        S.first = true;
        paint();
        hideBoot();
        lvlStart();
      } else if (/^level load: done/.test(s)) {
        lvlEnd();
      } else if (window.gateStop?.test(s)) {
        hideBoot();
        lvlEnd();
      }
    }
  };

  startTips();
  startRain();
  timer = setInterval(paint,120);
  paint();
})();`;

const TOUCH_CONTROLS_JS_OVERRIDE = "/* Max Payne 2 touch controls. Loaded by <script src=\"touch-controls.js\"></script> before </body>. */\n(function () {\n  \"use strict\";\n\n  // This port's actual game canvas is #screen. Input is sent through web/input.js's\n  // native shared-memory DirectInput bridge (window.__mpInput), not Pointer Lock.\n  var CFG = { canvas: \"#screen\", sensitivity: 1.2, pointerEvents: false };\n  var host = document.createElement(\"div\");\n  host.id = \"mp2-touch-controls-host\";\n  host.style.cssText = \"position:fixed;inset:0;z-index:2147483647;pointer-events:none\";\n  (document.getElementById(\"game-container\") || document.body).appendChild(host);\n  var root = host.attachShadow({ mode: \"open\" });\n\n  root.innerHTML = '<style>' +\n    '#pad{--u:clamp(3px,1vmin,6px);--sr:env(safe-area-inset-right,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px);--st:env(safe-area-inset-top,0px);position:fixed;inset:0;width:100%;height:100%;touch-action:none;font-family:Arial,sans-serif}' +\n    'button{border:2px solid rgba(255,255,255,.55);background:rgba(12,14,18,.6);color:#fff;font:bold calc(var(--u)*2.3) Arial,sans-serif;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}' +\n    'button.on{background:#c4121a;border-color:#ff8a8f;filter:brightness(1.3)}button[hidden]{display:none!important}' +\n    'svg{width:52%;height:52%;fill:#fff;pointer-events:none}.l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}span{pointer-events:none}' +\n    '.b{position:absolute;border-radius:50%;width:calc(var(--u)*var(--s));height:calc(var(--u)*var(--s));right:calc(var(--u)*var(--r) + var(--sr));bottom:calc(var(--u)*var(--b) + var(--sb))}' +\n    '[data-a=fire]{background:rgba(196,18,26,.75);border:3px solid #ff6b70}' +\n    '[data-a=pause]{position:absolute;left:calc(12px + var(--sl));top:calc(12px + var(--st));width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:50%}' +\n    '#heal{position:absolute;left:50%;bottom:calc(8px + var(--sb));transform:translateX(-50%);width:calc(var(--u)*16);height:calc(var(--u)*16);border-radius:16px;border-color:#6fdc8c}' +\n    '#stick{position:absolute;left:calc(var(--u)*27 + var(--sl));top:calc(100% - var(--u)*28 - var(--sb));width:calc(var(--u)*34);height:calc(var(--u)*34);transform:translate(-50%,-50%);border-radius:50%;background:rgba(12,14,18,.4);border:2px solid rgba(255,255,255,.55);pointer-events:none}' +\n    '#knob{position:absolute;left:50%;top:50%;width:44%;height:44%;transform:translate(-50%,-50%);border-radius:50%;background:rgba(255,255,255,.75)}' +\n    '@media(orientation:portrait){#pad{--u:.85vmin}#stick{left:calc(var(--u)*21)}#heal{bottom:calc(var(--u)*72 + var(--sb))}}' +\n    '#switch{position:absolute;right:calc(var(--u)*3 + var(--sr));top:calc(var(--u)*3 + var(--st));width:calc(var(--u)*36);height:calc(var(--u)*16);border-radius:14px;font-size:calc(var(--u)*6);letter-spacing:.08em}' +\n    '#heal svg{fill:#6fdc8c;width:66%;height:66%}:host{all:initial}' +\n    '*{margin:0;padding:0;box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}' +\n    '#pad{pointer-events:auto;display:none}#toggle{pointer-events:auto;position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);flex-direction:row;padding:6px 14px;border-radius:6px;font-size:13px;z-index:2;white-space:nowrap;min-width:104px}' +\n    '</style>' +\n    '<button id=\"toggle\" type=\"button\" aria-pressed=\"false\">TOUCH: OFF</button>' +\n    '<div id=\"pad\" aria-label=\"Mobile game controls\">' +\n    '<div id=\"stick\"><div id=\"knob\"></div></div>' +\n    '<button data-a=\"pause\" type=\"button\" aria-label=\"Pause\">II</button>' +\n    '<button id=\"switch\" data-a=\"next\" type=\"button\">SWITCH</button>' +\n    '<button id=\"heal\" data-a=\"heal\" type=\"button\" aria-label=\"Painkillers\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 3h6v6h6v6h-6v6H9v-6H3V9h6z\"/></svg></button>' +\n    '<button class=\"b\" data-a=\"fire\" type=\"button\" aria-label=\"Fire\" style=\"--s:23;--r:8;--b:19\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 9q0-5 3-7 3 2 3 7v9H9z M9 20h6v2H9z\"/></svg></button>' +\n    '<button class=\"b\" data-a=\"scope\" type=\"button\" aria-label=\"Scope (hold)\" hidden style=\"--s:14;--r:27;--b:51\"><svg viewBox=\"0 0 24 24\"><path class=\"l\" d=\"M12 2v6M12 16v6M2 12h6M16 12h6M12 4a8 8 0 1 0 .1 0\"/></svg><span>SCOPE</span></button>' +\n    '<button class=\"b\" data-a=\"reload\" type=\"button\" aria-label=\"Reload\" style=\"--s:13;--r:9;--b:47\"><svg viewBox=\"0 0 24 24\"><path class=\"l\" d=\"M20 12a8 8 0 1 1-3-6M18 2v5h-5\"/></svg><span>LOAD</span></button>' +\n    '<button class=\"b\" data-a=\"slow\" type=\"button\" aria-label=\"Bullet Time\" style=\"--s:15;--r:35;--b:33\"><svg viewBox=\"0 0 24 24\"><path class=\"l\" d=\"M6 3h12M6 21h12M7 3c0 6 10 12 10 18M17 3c0 6-10 12-10 18\"/></svg><span>SLOW</span></button>' +\n    '<button class=\"b\" data-a=\"dodge\" type=\"button\" aria-label=\"Shootdodge (hold)\" style=\"--s:15;--r:35;--b:13\"><svg viewBox=\"0 0 24 24\"><path class=\"l\" d=\"M3 17q7-14 17-6M20 5v6h-6M4 21h16\"/></svg><span>DODGE</span></button>' +\n    '<button class=\"b\" data-a=\"jump\" type=\"button\" aria-label=\"Jump\" style=\"--s:14;--r:13;--b:2\"><svg viewBox=\"0 0 24 24\"><path class=\"l\" d=\"M5 12l7-7 7 7M5 19l7-7 7 7\"/></svg><span>JUMP</span></button>' +\n    '<button class=\"b\" data-a=\"duck\" type=\"button\" aria-label=\"Duck\" style=\"--s:13;--r:31;--b:0\"><svg viewBox=\"0 0 24 24\"><path class=\"l\" d=\"M5 5l7 7 7-7M5 12l7 7 7-7\"/></svg><span>DUCK</span></button>' +\n    '<button class=\"b\" data-a=\"use\" type=\"button\" aria-label=\"Use\" hidden style=\"--s:13;--r:53;--b:22\"><svg viewBox=\"0 0 24 24\"><path class=\"l\" d=\"M8 13V5a2 2 0 0 1 4 0v6-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v4c0 4-3 7-7 7s-5-2-9-9q2-2 4 1\"/></svg><span>USE</span></button>' +\n    '<button class=\"b\" data-a=\"nade\" type=\"button\" aria-label=\"Secondary attack\" style=\"--s:13;--r:53;--b:4\"><svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"14\" r=\"7\"/><path class=\"l\" d=\"M9 7V4h5l4 4\"/></svg><span>NADE</span></button>' +\n    '</div>';\n\n  var $ = function (id) { return root.getElementById(id); };\n  var pad = $(\"pad\"), stick = $(\"stick\"), knob = $(\"knob\"), toggle = $(\"toggle\");\n  var canvas = document.querySelector(CFG.canvas) || document.querySelector(\"canvas\");\n  var move = null, cam = null, mode = \"menu\";\n  var activeButtonPointers = new Map();\n  var keyOwners = new Map(), mouseOwners = new Map();\n  var heldStick = { w:false, a:false, s:false, d:false };\n  var coarse = matchMedia(\"(pointer:coarse)\");\n\n  // DirectInput scan codes from web/input.js. The bridge writes to the exact shared\n  // ring consumed by the original game thread, avoiding synthetic DOM event quirks.\n  var KEYS = {\n    jump:0x39, duck:0x2e, dodge:0x2a, reload:0x13,\n    use:0x12, scope:0x12, nade:0x21, heal:0x0f, pause:0x01,\n    w:0x11, a:0x1e, s:0x1f, d:0x20\n  };\n  var MOUSE = { fire:0, slow:1 };\n  var api = null;\n  var mx = innerWidth / 2, my = innerHeight / 2;\n\n  function inputApi() {\n    if (window.__mpInput) api = window.__mpInput;\n    return api;\n  }\n  function target() {\n    return document.querySelector(CFG.canvas) || document.querySelector(\"canvas\") || document;\n  }\n  function key(name, down, owner) {\n    var code = KEYS[name];\n    if (code == null) return;\n    owner = owner || (\"key:\" + name);\n    var owners = keyOwners.get(code);\n    if (!owners) { owners = new Set(); keyOwners.set(code, owners); }\n    var wasDown = owners.size > 0;\n    if (down) owners.add(owner); else owners.delete(owner);\n    var isDown = owners.size > 0;\n    if (wasDown === isDown) return;\n    if (inputApi() && typeof api.key === \"function\") {\n      api.key(code, isDown);\n      return;\n    }\n    var names = {\n      jump:[\"Space\",\" \",32],duck:[\"KeyC\",\"c\",67],dodge:[\"ShiftLeft\",\"Shift\",16],\n      reload:[\"KeyR\",\"r\",82],use:[\"KeyE\",\"e\",69],scope:[\"KeyE\",\"e\",69],\n      nade:[\"KeyF\",\"f\",70],heal:[\"Tab\",\"Tab\",9],pause:[\"Escape\",\"Escape\",27],\n      w:[\"KeyW\",\"w\",87],a:[\"KeyA\",\"a\",65],s:[\"KeyS\",\"s\",83],d:[\"KeyD\",\"d\",68]\n    };\n    var info = names[name] || [\"\",\"\",0];\n    var event = new KeyboardEvent(isDown ? \"keydown\" : \"keyup\", {\n      code:info[0],key:info[1],keyCode:info[2],which:info[2],\n      bubbles:true,cancelable:true\n    });\n    Object.defineProperty(event,\"keyCode\",{get:function(){return info[2];}});\n    Object.defineProperty(event,\"which\",{get:function(){return info[2];}});\n    target().dispatchEvent(event);\n  }\n  function mouse(type, button, dx, dy, owner) {\n    if (type === \"mousemove\") {\n      dx = (dx || 0) * CFG.sensitivity;\n      dy = (dy || 0) * CFG.sensitivity;\n      if (inputApi() && typeof api.move === \"function\") {\n        api.move(dx,dy);\n      } else {\n        mx = Math.max(0,Math.min(innerWidth,mx+dx));\n        my = Math.max(0,Math.min(innerHeight,my+dy));\n        target().dispatchEvent(new MouseEvent(\"mousemove\",{\n          button:0,buttons:0,movementX:dx,movementY:dy,\n          clientX:mx,clientY:my,bubbles:true,cancelable:true\n        }));\n      }\n      return;\n    }\n    var owners = mouseOwners.get(button);\n    if (!owners) { owners = new Set(); mouseOwners.set(button,owners); }\n    owner = owner || (\"mouse:\" + button);\n    var wasDown = owners.size > 0;\n    if (type === \"mousedown\") owners.add(owner); else owners.delete(owner);\n    var isDown = owners.size > 0;\n    if (wasDown === isDown) return;\n    if (inputApi() && typeof api.button === \"function\") {\n      api.button(button,isDown);\n    } else {\n      var ev = new MouseEvent(isDown ? \"mousedown\" : \"mouseup\",{\n        button:button === 1 ? 2 : button,buttons:isDown ? (button===0?1:2) : 0,\n        clientX:mx,clientY:my,bubbles:true,cancelable:true\n      });\n      target().dispatchEvent(ev);\n    }\n  }\n  function wheelDown() {\n    if (inputApi() && typeof api.wheel === \"function\") api.wheel(-120);\n    else target().dispatchEvent(new WheelEvent(\"wheel\",{deltaY:100,clientX:mx,clientY:my,bubbles:true,cancelable:true}));\n  }\n  function press(action, down, owner) {\n    if (action in MOUSE) {\n      mouse(down ? \"mousedown\" : \"mouseup\",MOUSE[action],0,0,owner);\n    } else if (action in KEYS) {\n      key(action,down,owner);\n    } else if (down && action === \"next\") {\n      wheelDown();\n    }\n  }\n  function look(dx,dy) { mouse(\"mousemove\",0,dx,dy); }\n\n  var ends = [];\n  [].forEach.call(pad.querySelectorAll(\"button\"),function(button){\n    var id = null, x = 0, y = 0, action = button.getAttribute(\"data-a\");\n    function end(e) {\n      if (id === null || (e && e.pointerId !== id)) return;\n      var token = \"button:\" + id;\n      press(action,false,token);\n      activeButtonPointers.delete(id);\n      id = null;\n      button.classList.remove(\"on\");\n    }\n    ends.push(function(){ if(id !== null) end({pointerId:id}); });\n    button.addEventListener(\"pointerdown\",function(e){\n      e.preventDefault();e.stopPropagation();\n      if(id !== null || button.hidden) return;\n      try { button.setPointerCapture(e.pointerId); } catch {}\n      id=e.pointerId;x=e.clientX;y=e.clientY;\n      activeButtonPointers.set(id,{action:action,button:button});\n      button.classList.add(\"on\");\n      press(action,true,\"button:\"+id);\n      if(action===\"next\") end({pointerId:id});\n    });\n    button.addEventListener(\"pointermove\",function(e){\n      if(action===\"fire\" && e.pointerId===id) {\n        look(e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY;\n      }\n    });\n    button.addEventListener(\"pointerup\",end);\n    button.addEventListener(\"pointercancel\",end);\n    button.addEventListener(\"lostpointercapture\",end);\n  });\n\n  function steer(x,y) {\n    var want={w:y<-.35,s:y>.35,a:x<-.35,d:x>.35};\n    Object.keys(want).forEach(function(k){\n      if(want[k]!==heldStick[k]){\n        heldStick[k]=want[k];\n        key(k,want[k],\"stick:\"+k);\n      }\n    });\n  }\n  function onPadDown(e) {\n    if(e.target!==pad || mode!==\"game\") return;\n    e.preventDefault();\n    try { pad.setPointerCapture(e.pointerId); } catch {}\n    var p={id:e.pointerId,x:e.clientX,y:e.clientY};\n    if(p.x<innerWidth/2 && p.y>innerHeight*.35) {\n      if(!move) {move=p;stick.style.left=p.x+\"px\";stick.style.top=p.y+\"px\";}\n    } else if(!cam) cam=p;\n  }\n  function onPadMove(e) {\n    if(move && e.pointerId===move.id) {\n      var R=stick.offsetWidth/2,dx=e.clientX-move.x,dy=e.clientY-move.y,d=Math.hypot(dx,dy);\n      if(d>R){dx*=R/d;dy*=R/d;}\n      knob.style.left=(50+dx/R*50)+\"%\";\n      knob.style.top=(50+dy/R*50)+\"%\";\n      steer(dx/R,dy/R);\n    } else if(cam && e.pointerId===cam.id) {\n      look(e.clientX-cam.x,e.clientY-cam.y);\n      cam.x=e.clientX;cam.y=e.clientY;\n    }\n  }\n  function onPadUp(e) {\n    if(move && e.pointerId===move.id) {\n      move=null;stick.style.left=stick.style.top=knob.style.left=knob.style.top=\"\";\n      steer(0,0);\n    }\n    if(cam && e.pointerId===cam.id) cam=null;\n  }\n  pad.addEventListener(\"pointerdown\",onPadDown);\n  pad.addEventListener(\"pointermove\",onPadMove,{passive:false});\n  pad.addEventListener(\"pointerup\",onPadUp);\n  pad.addEventListener(\"pointercancel\",onPadUp);\n  pad.addEventListener(\"lostpointercapture\",onPadUp);\n  pad.addEventListener(\"contextmenu\",function(e){e.preventDefault();});\n\n  function releaseAll() {\n    ends.forEach(function(fn){fn();});\n    steer(0,0);\n    move=cam=null;\n    stick.style.left=stick.style.top=knob.style.left=knob.style.top=\"\";\n    keyOwners.forEach(function(owners,code){\n      if(owners.size) {\n        var current=inputApi();\n        if(current && current.key) current.key(code,false);\n      }\n    });\n    keyOwners.clear();\n    mouseOwners.forEach(function(owners,button){\n      if(owners.size) {\n        var current=inputApi();\n        if(current && current.button) current.button(button,false);\n      }\n    });\n    mouseOwners.clear();\n  }\n\n  // Phones/tablets start ON, desktop starts OFF. The choice is kept per browser.\n  var defaultOn = coarse.matches || window.MP_DEVICE===\"phone\" || window.MP_DEVICE===\"tablet\";\n  var on = defaultOn;\n  try {\n    var saved = localStorage.getItem(\"mp2-touch-controls-enabled\");\n    if(saved===\"on\") on=true;\n    else if(saved===\"off\") on=false;\n  } catch {}\n  function render() {\n    releaseAll();\n    pad.style.display = on && mode===\"game\" ? \"block\" : \"none\";\n    toggle.textContent = \"TOUCH: \" + (on ? \"ON\" : \"OFF\");\n    toggle.setAttribute(\"aria-pressed\",String(on));\n    toggle.dataset.on=String(on);\n  }\n  toggle.addEventListener(\"click\",function(){\n    on=!on;\n    try { localStorage.setItem(\"mp2-touch-controls-enabled\",on?\"on\":\"off\"); } catch {}\n    render();\n  });\n\n  // The actual input ring reports: 1 = menu, 2 = graphic novel/cutscene, 3 = gameplay, 7 = other.\n  // Only the playable game mode receives the HUD; all menus/cutscenes are left to the existing menu controls.\n  function syncGameMode() {\n    var current=inputApi();\n    if(!current || typeof current.mode!==\"function\") return;\n    var next=current.mode()===3 ? \"game\" : \"menu\";\n    if(next!==mode) {\n      mode=next;\n      if(mode!==\"game\") {\n        showControl(\"use\",false);\n        showControl(\"scope\",false);\n      } else {\n        showControl(\"use\",true);\n        // Scope is contextual: show it only when the game/UI integration requests it.\n      }\n      render();\n    }\n  }\n  function showControl(action,visible) {\n    var el=pad.querySelector('[data-a=\"'+action+'\"]');\n    if(el) el.hidden=!visible;\n  }\n\n  window.touchUI = {\n    show:function(action,visible){showControl(action,!!visible);},\n    setMode:function(next){mode=next===\"game\"?\"game\":\"menu\";if(mode!==\"game\"){showControl(\"use\",false);showControl(\"scope\",false);}else showControl(\"use\",true);render();},\n    isEnabled:function(){return on;},\n    getMode:function(){return mode;}\n  };\n\n  var modeTimer=setInterval(syncGameMode,200);\n  syncGameMode();\n  render();\n\n  window.addEventListener(\"blur\",releaseAll);\n  document.addEventListener(\"visibilitychange\",function(){\n    if(document.visibilityState!==\"visible\") releaseAll();\n  });\n\n  // Prevent context menus, selection, drag ghosts, Safari pinch gestures, and browser zoom.\n  [\"contextmenu\",\"selectstart\",\"dragstart\"].forEach(function(type){\n    window.addEventListener(type,function(e){e.preventDefault();},true);\n  });\n  [\"gesturestart\",\"gesturechange\",\"gestureend\"].forEach(function(type){\n    document.addEventListener(type,function(e){e.preventDefault();},{passive:false});\n  });\n  host.addEventListener(\"touchstart\",function(e){\n    if(e.composedPath()[0]!==toggle)e.preventDefault();\n  },{passive:false});\n  host.addEventListener(\"touchmove\",function(e){e.preventDefault();},{passive:false});\n  var style=document.createElement(\"style\");\n  style.textContent=\"html,body,canvas,button,img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}canvas{touch-action:none}body{overscroll-behavior:none}\";\n  document.head.appendChild(style);\n\n  // Used by fullscreen and future engine calls. No game or rendering code is modified.\n  window.touchUIInput = {\n    key:key, mouse:mouse, wheelDown:wheelDown,\n    canvas:canvas, config:CFG,\n    destroy:function(){clearInterval(modeTimer);releaseAll();host.remove();}\n  };\n})();";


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
  '#game-stage #boot{position:absolute!important;inset:0!important;z-index:500!important;display:block!important;box-sizing:border-box;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#1b232c,#090c10 55%,#020304);color:#e9e6e1;font-family:Oswald,"Arial Narrow",sans-serif;transition:opacity 1.6s ease}',
  '#game-stage #boot.off{opacity:0!important;pointer-events:none}',
  '#game-stage #boot .b-in{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;box-sizing:border-box;width:100%;height:100%;max-height:none;margin:0;padding:60px 4vw calc(5vh + env(safe-area-inset-bottom));border:0;border-radius:0;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;text-align:center;overflow:hidden}',
  '#boot .bg,#boot .art,#boot .shade,#boot #rain{position:absolute;pointer-events:none}',
  '#boot .bg,#boot .shade{inset:0}',
  '#boot .bg{z-index:0;filter:blur(24px) brightness(.4);transform:scale(1.1);background:url("/max-payne-2-loading-poster.jpg") center/cover no-repeat}',
  '#boot .art{z-index:1;top:0;left:50%;width:min(100vw,133.33vh);aspect-ratio:4/3;transform:translateX(-50%);background:url("/max-payne-2-loading-poster.jpg") center/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}',
  '#boot .shade{z-index:2;background:linear-gradient(to top,#050607 0%,#050607ee 22%,#05060788 40%,transparent 62%)}',
  '#boot #rain{z-index:3;inset:0;display:block;width:100%;height:100%;pointer-events:none}',
  '#boot .hud{position:relative;z-index:4;width:min(720px,100%);margin:auto 0 0;text-align:center}',
  '#boot .head{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;margin:0 0 9px;color:#f0ede8;text-shadow:0 2px 8px #000}',
  '#boot .head h1{margin:0;color:#f0ede8;font:700 clamp(24px,6vmin,44px)/1.05 Oswald,"Arial Narrow",sans-serif;letter-spacing:.18em}',
  '#boot #b-percent{flex:0 0 auto;color:#ff2a32;font:700 clamp(30px,8vmin,56px)/1.2 Oswald,"Arial Narrow",sans-serif;font-variant-numeric:tabular-nums}',
  '#boot .track{box-sizing:border-box;width:100%;height:12px;padding:2px;border:1px solid #5a2326;border-radius:0;background:#000;overflow:hidden}',
  '#boot #b-bar{display:block;width:0;height:100%;min-width:0;border-radius:0;background:linear-gradient(90deg,#6d060b,#e0151e,#ff4a50);box-shadow:0 0 16px #ff1e28aa;transition:width .22s linear}',
  '#boot .row{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:8px;color:#9aa3a8;font:400 14px/1.4 Oswald,"Arial Narrow",sans-serif;text-align:left;text-shadow:0 2px 8px #000}',
  '#boot #b-stage{color:#aeb6bd}',
  '#boot #b-eta{flex:0 0 auto;color:#fff;font-variant-numeric:tabular-nums;text-align:right}',
  '#boot #b-hint{margin-top:4px;color:#7f8a93;font:400 11px/1.3 Oswald,"Arial Narrow",sans-serif;text-align:right;text-shadow:0 2px 8px #000}',
  '#boot #tip{display:flex;justify-content:center;align-items:flex-start;gap:7px;min-height:3em;margin-top:2vmin;color:#c9ced2;font:400 clamp(14px,3vmin,18px)/1.45 Oswald,"Arial Narrow",sans-serif;text-align:center;text-shadow:0 2px 8px #000;transition:opacity .4s}',
  '#boot #tip:before{content:"💡";flex:0 0 auto}',
  '#boot #b-tip{max-width:680px}',
  '#game-stage #lvl{position:absolute!important;z-index:420!important;left:50%!important;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px))!important;display:block!important;box-sizing:border-box;width:min(520px,calc(100% - 28px));min-width:0;margin:0;padding:13px 15px 12px;overflow:hidden;border:1px solid rgba(225,231,241,.22);border-left:2px solid #b8444b;border-radius:3px;background:rgba(5,8,14,.9);box-shadow:0 8px 28px rgba(0,0,0,.42);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);opacity:0;transform:translate(-50%,10px);transition:opacity .18s ease,transform .18s ease}',
  '#game-stage #lvl.on{opacity:1;transform:translate(-50%,0)}',
  '#lvl .lvl-main{min-width:0;padding:0!important}',
  '#lvl .lvl-head{display:flex;justify-content:flex-start;align-items:center;gap:10px;margin:0 0 6px}',
  '#lvl .lvl-head small{color:#c65a60;font:700 12px/1.2 Oswald,"Arial Narrow",sans-serif;letter-spacing:.16em}',
  '#lvl #lvl-time,#lvl .lvl-art,#lvl .lvl-tip{display:none!important}',
  '#lvl #lvl-name{display:block;margin:0 0 3px;color:#f2f4f8;font:600 18px/1.2 Oswald,"Arial Narrow",sans-serif;letter-spacing:.05em;text-transform:uppercase}',
  '#lvl .lvl-status{color:#a4adbb;font:400 12px/1.4 Oswald,"Arial Narrow",sans-serif}',
  '#lvl .lvl-meter{height:6px;margin:10px 0 0;padding:1px;border:1px solid #5a2326;border-radius:0;background:#000;overflow:hidden}',
  '#lvl .lvl-meter i{display:block;width:30%;height:100%;border-radius:0;background:linear-gradient(90deg,#6d060b,#e0151e,#ff4a50);animation:level-loading-sweep 1.8s linear infinite}',
  '@keyframes level-loading-sweep{0%{transform:translateX(-110%)}100%{transform:translateX(350%)}}',
  '#mp2-game-controls{position:absolute;z-index:660;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));display:flex;gap:8px;align-items:center}',
  '#mp2-game-controls button{display:inline-flex;align-items:center;justify-content:center;min-width:0;width:auto;height:36px;padding:6px 12px;border:1px solid #ffffff44;border-radius:4px;background:#0009;color:#fff;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;font:600 14px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;touch-action:manipulation}',
  '#mp2-game-controls button:hover,#mp2-game-controls button:focus-visible{border-color:#ff4a50;outline:1px solid #ff4a50;outline-offset:2px}',
  '#mp2-game-controls #mp2-touch-toggle{display:inline-flex!important;opacity:.82;cursor:default}',
  '#mp2-game-controls #mp2-touch-toggle:disabled{color:#c1c1c1;border-color:#ffffff30}',
  '#mp2-fs-hint{position:absolute;z-index:670;left:50%;top:calc(env(safe-area-inset-top) + 58px);transform:translateX(-50%);max-width:calc(100% - 24px);padding:8px 13px;background:#08090be8;border:1px solid #ffffff35;border-radius:4px;color:#f3efe6;font:500 13px/1.35 Oswald,"Arial Narrow",sans-serif;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}',
  '#mp2-fs-hint.on{opacity:1}',
  '@media(max-width:600px){#game-stage #boot .b-in{padding:54px 5vw calc(4vh + env(safe-area-inset-bottom))}#boot .art{width:min(100vw,133.33vh)}#boot .head h1{font-size:clamp(22px,7vmin,34px)}#boot #b-percent{font-size:clamp(28px,8vmin,42px)}#boot .row{font-size:12px}#boot #tip{font-size:clamp(13px,3.4vmin,16px);margin-top:2.5vh}#mp2-game-controls button{height:34px;padding:5px 9px;font-size:12px}}',
  '@media(max-height:520px){#game-stage #boot .b-in{padding:48px 4vw 14px}#boot .head{margin-bottom:5px}#boot .head h1{font-size:clamp(22px,6vh,34px)}#boot #b-percent{font-size:clamp(27px,7vh,40px)}#boot #tip{margin-top:8px;min-height:0;font-size:12px}}',
  '@media(prefers-reduced-motion:reduce){#boot{transition:none!important}#boot #rain{display:none!important}#lvl .lvl-meter i{animation:none!important}}'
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
  html = html.replace(/<meta\s+name=["\']viewport["\'][^>]*>/i, '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">');
  html = html.replace(/^\s*startTouch\(inp,\s*canvas\);\s*$/m, "  // Touch HUD replaced by touch-controls.js; keep the existing menu pad.");
  html = html.replace(/<div id="boot"[\s\S]*?<\/div><\/div>\s*<div id="lvl"[\s\S]*?<\/div>/i, `<div id="boot" role="status" aria-live="polite"><div class="b-in">
<div class="bg" aria-hidden="true"></div><div class="art" aria-hidden="true"></div><div class="shade" aria-hidden="true"></div><canvas id="rain" aria-hidden="true"></canvas>
<div class="hud">
<div class="head"><h1>LOADING...</h1><div id="b-percent">0%</div></div>
<div class="track" role="progressbar" aria-label="Game loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="b-bar"></div></div>
<div class="row"><span id="b-stage">Preparing game files...</span><span id="b-eta">Calculating time...</span></div>
<div id="b-hint">Starting browser game...</div>
<div id="tip"><span id="b-tip">Shootdodge through doorways to get the first shot on waiting enemies.</span></div>
</div></div></div>
<div id="lvl" role="status" aria-live="polite"><div class="lvl-main">
<div class="lvl-head"><small>LOADING MISSION</small></div>
<b id="lvl-name">Preparing mission</b>
<div class="lvl-status" id="lvl-status">Preparing level data and resources</div>
<div class="lvl-meter"><i></i></div>
</div></div>`);
  html = html.replace(/<body>/i, '<body><main id="game-stage" aria-label="Max Payne 2 game">');
  html = html.replace(/\s*\/\/ Desktop: a click on the game takes the whole screen;[\s\S]*?\n\s*\}\);\n/, "\n");
  const engineKey = (map && map.engineWasm ? map.engineWasm : "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const head = '<meta name="mp2-engine-key" content="' + engineKey + '">' +
    '<link rel="preload" as="image" href="/max-payne-2-loading-poster.jpg" fetchpriority="high">' +
    '<link rel="preconnect" href="https://fonts.googleapis.com">' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap" rel="stylesheet">' +
    '<style id="mp2-site-shell-css">' + HOME_CSS + '</style>' +
    '<script>(function(){try{window.MP_TOUCH_DISABLED=localStorage.getItem("mp2-touch-controls")==="off";}catch(e){window.MP_TOUCH_DISABLED=false;}try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});}catch(e){}})();</script>';
  html = html.replace("</head>", head + "</head>");
  const controls = [
    '<div id="mp2-game-controls" aria-label="Game display controls">',
    '<button id="mp2-fullscreen" type="button" aria-label="Enter fullscreen" title="Fullscreen">⛶ FULL SCREEN</button>',
    '</div><div id="mp2-fs-hint" role="status" aria-live="polite"></div>',
    '<div id="mp2-scroll-hint" aria-label="Swipe up here to scroll to the About section"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg><span>SWIPE UP FOR INFO</span></div>',
    '<script>(function(){var root=document.documentElement,fs=document.getElementById("mp2-fullscreen"),hint=document.getElementById("mp2-fs-hint");if(!root||!fs)return;',
    'function showHint(text){if(!hint)return;hint.textContent=text;hint.classList.add("on");clearTimeout(showHint.t);showHint.t=setTimeout(function(){hint.classList.remove("on");},5200);}',
    'var keyboardLocked=false,lastEsc=0;function isRootFullscreen(){return document.fullscreenElement===root||document.webkitFullscreenElement===root;}function unlockKeyboard(){try{if(navigator.keyboard&&navigator.keyboard.unlock)navigator.keyboard.unlock();}catch(e){}keyboardLocked=false;}',
    'async function enterFs(){try{if(isRootFullscreen())return;var request=root.requestFullscreen||root.webkitRequestFullscreen;if(!request)throw new Error("Fullscreen unavailable");await request.call(root,{navigationUI:"hide"});try{if(navigator.keyboard&&navigator.keyboard.lock){await navigator.keyboard.lock(["Escape"]);keyboardLocked=true;}}catch(e){keyboardLocked=false;}showHint(keyboardLocked?"ESC once: Game Menu · ESC twice: Exit Fullscreen":"Press ESC or use the fullscreen button to exit.");}catch(e){showHint("Fullscreen is unavailable here. On iPhone Safari, use Add to Home Screen for an app-like full-screen view.");}}',
    'function exitFs(){unlockKeyboard();var leave=document.exitFullscreen||document.webkitExitFullscreen;if(leave)Promise.resolve(leave.call(document)).catch(function(){});}',
    'fs.addEventListener("click",function(){if(isRootFullscreen())exitFs();else enterFs();});',
    'function paintFs(){var on=isRootFullscreen();fs.textContent=on?"✕ EXIT FULL SCREEN":"⛶ FULL SCREEN";fs.setAttribute("aria-label",on?"Exit fullscreen":"Enter fullscreen");fs.title=on?"Exit fullscreen":"Fullscreen";if(!on)unlockKeyboard();}',
    'document.addEventListener("fullscreenchange",paintFs);document.addEventListener("webkitfullscreenchange",paintFs);paintFs();document.addEventListener("keydown",function(e){if(e.code!=="Escape"||!keyboardLocked||!isRootFullscreen())return;var now=performance.now();if(now-lastEsc<650){e.preventDefault();e.stopImmediatePropagation();lastEsc=0;exitFs();}else lastEsc=now;},true);',
    'var ids=new Set(["touch","fsguide","hint","hintmk","mpff","mp2-badge","mp2-drawer","coi"]);var obs=new MutationObserver(function(records){for(var r of records)for(var n of r.addedNodes){if(n.nodeType===1&&ids.has(n.id)&&n.parentNode!==document.body)document.body.appendChild(n);}});obs.observe(document.body,{childList:true});',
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
  if (!/src=["\']\/?touch-controls\.js["\']/.test(html)) html = html.replace(/<\/body>/i, '<script src="/touch-controls.js"></script>\n</body>');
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
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    const pathKey = path.length > 1 ? path.replace(/\/+$/, "") : path;

    // The page is cross-origin isolated (COEP=require-corp). Proxy the poster
    // through this origin so the browser can render it as a CSS background.
    if (path === "/max-payne-2-loading-poster.jpg" && (request.method === "GET" || request.method === "HEAD")) {
      try {
        const cache = caches.default;
        const cacheKey = new Request(new URL("/max-payne-2-loading-poster.jpg", url.origin).toString(), { method: "GET" });
        const cached = await cache.match(cacheKey);
        if (cached) {
          return isolated(request.method === "HEAD"
            ? new Response(null, { status: cached.status, headers: cached.headers })
            : cached);
        }

        const upstream = await fetch("https://preview.redd.it/happy-20th-birthday-to-max-payne-2-the-fall-of-max-payne-2-v0-iyoes4wtx6ub1.jpg?width=640&crop=smart&auto=webp&s=04ef9b6119525ff78191e0d61caefcddace57b0b", {
          method: "GET",
          headers: {
            "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
            "User-Agent": "Mozilla/5.0 (compatible; MaxPayne2Browser/1.0)"
          },
          redirect: "follow"
        });
        if (!upstream.ok) {
          return isolated(new Response("Loading poster upstream returned HTTP " + upstream.status, {
            status: 502,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
          }), true);
        }

        const contentType = (upstream.headers.get("content-type") || "image/jpeg").split(";")[0].trim().toLowerCase();
        if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(contentType)) {
          return isolated(new Response("Loading poster source did not return an image (" + contentType + ")", {
            status: 502,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
          }), true);
        }

        const headers = new Headers({
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=86400, s-maxage=604800",
          "Cross-Origin-Resource-Policy": "same-origin",
          "X-Content-Type-Options": "nosniff"
        });
        const imageResponse = new Response(upstream.body, { status: 200, headers });
        ctx.waitUntil(cache.put(cacheKey, imageResponse.clone()));
        return isolated(request.method === "HEAD" ? new Response(null, { status: 200, headers }) : imageResponse);
      } catch (error) {
        console.error(JSON.stringify({
          event: "loading_poster_proxy_error",
          error: error instanceof Error ? error.message : String(error)
        }));
        return isolated(new Response("Loading poster is temporarily unavailable", {
          status: 502,
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
        }), true);
      }
    }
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

    if (path === "/touch-controls.js" && (request.method === "GET" || request.method === "HEAD")) {
      return isolated(new Response(request.method === "HEAD" ? null : TOUCH_CONTROLS_JS_OVERRIDE, {
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }
      }), true);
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