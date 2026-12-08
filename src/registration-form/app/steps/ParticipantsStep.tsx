import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { __ } from "@wordpress/i18n";
import { AddressField } from "../form/field/Address";
import { LessonSelect } from "../form/field/LessonSelect";
import { UploadField } from "../form/field/Upload";
import { isParticipantMinor } from "../helpers";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";

const TEXT_DOMAIN = "wolf-membership";

export function ParticipantsStep({
  participants,
  lessons,
  selectedParticipantIndex,
  onChangeParticipant,
  onAddParticipant,
  onRemoveParticipant,
  onSelectParticipant,
  onNext,
  canNext,
  campaignId,
}: {
  campaignId: string;
  participants: any[];
  lessons: any[];
  selectedParticipantIndex: number;
  onChangeParticipant: (index: number, field: string, value: any) => void;
  onAddParticipant: () => void;
  onRemoveParticipant: (index: number) => void;
  onSelectParticipant: (index: number) => void;
  onNext: () => void;
  canNext: boolean;
}) {
  const presignUrl = `/wp-json/wolf-memberships/v1/campaigns/${campaignId}/upload-file`;
  const selectedParticipant =
    participants[selectedParticipantIndex] || participants[0];

  return (
    <Box>
      <Typography variant="subtitle1" gutterBottom>
        {__("Register one or more participants", TEXT_DOMAIN)}
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
        {participants.map((participant, index) => (
          <Button
            key={index}
            variant={
              selectedParticipantIndex === index ? "contained" : "outlined"
            }
            color={selectedParticipantIndex === index ? "primary" : "inherit"}
            onClick={() => onSelectParticipant(index)}
            sx={{ textTransform: "none" }}
          >
            {__("Participant", TEXT_DOMAIN)} {index + 1}
            {participant.firstname || participant.lastname
              ? ` · ${participant.firstname} ${participant.lastname}`.trim()
              : ""}
          </Button>
        ))}
      </Box>

      {selectedParticipant && (
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Box sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              mb: 2,
            }}
            >
              <Typography variant="h6">
                {__("Participant", TEXT_DOMAIN)} {selectedParticipantIndex + 1}
              </Typography>
              {participants.length > 1 && (
                <IconButton
                  color="error"
                  aria-label={__("Remove participant", TEXT_DOMAIN)}
                  onClick={() => onRemoveParticipant(selectedParticipantIndex)}
                >
                  <RemoveIcon />
                </IconButton>
              )}
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label={__("First Name", TEXT_DOMAIN)}
                value={selectedParticipant.firstname}
                onChange={(event) =>
                  onChangeParticipant(
                    selectedParticipantIndex,
                    "firstname",
                    event.target.value,
                  )
                }
                fullWidth
                required
              />
              <TextField
                label={__("Last Name", TEXT_DOMAIN)}
                value={selectedParticipant.lastname}
                onChange={(event) =>
                  onChangeParticipant(
                    selectedParticipantIndex,
                    "lastname",
                    event.target.value,
                  )
                }
                fullWidth
                required
              />
              <TextField
                label={__("Birthdate", TEXT_DOMAIN)}
                type="date"
                value={selectedParticipant.birthdate}
                onChange={(event) =>
                  onChangeParticipant(
                    selectedParticipantIndex,
                    "birthdate",
                    event.target.value,
                  )
                }
                fullWidth
                required
              />
              <Select label={__("Gender", TEXT_DOMAIN)} value={selectedParticipant.gender || ""} onChange={(event) =>
                onChangeParticipant(
                  selectedParticipantIndex,
                  "gender",
                  event.target.value,
                )
              } fullWidth required>
                <MenuItem value="male">{__("Male", TEXT_DOMAIN)}</MenuItem>
                <MenuItem value="female">{__("Female", TEXT_DOMAIN)}</MenuItem>
              </Select>
              <TextField
                label={__("Nationality", TEXT_DOMAIN)}
                value={selectedParticipant.nationality || ""}
                onChange={(event) =>
                  onChangeParticipant(
                    selectedParticipantIndex,
                    "nationality",
                    event.target.value,
                  )
                }
                fullWidth
                required
              />
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" gutterBottom>
                {__("Address", TEXT_DOMAIN)}
              </Typography>

              <AddressField
                address={selectedParticipant.address || {}}
                onChange={(address) => {
                  onChangeParticipant(selectedParticipantIndex, "address", {
                    ...(selectedParticipant.address || {}),
                    ...address,
                  });
                }}
              />
            </Box>

            {isParticipantMinor(selectedParticipant.birthdate) && (
              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" gutterBottom>
                  {__("Minor Information", TEXT_DOMAIN)}
                </Typography>

                {[
                  { key: "tutor1", label: __("Guardian 1", TEXT_DOMAIN) },
                  { key: "tutor2", label: __("Guardian 2", TEXT_DOMAIN) },
                ].map(({ key, label }) => (
                  <>
                    <Box
                      key={key}
                      sx={{
                        mb: 3,
                        p: 2,
                        border: "1px solid rgba(0,0,0,0.12)",
                        borderRadius: 1,
                      }}
                    >
                      <Typography variant="subtitle2" gutterBottom>
                        {label}
                      </Typography>
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                          gap: 2,
                        }}
                      >
                        <TextField
                          label={__("First Name", TEXT_DOMAIN)}
                          value={selectedParticipant[key]?.firstname || ""}
                          onChange={(event) =>
                            onChangeParticipant(selectedParticipantIndex, key, {
                              ...(selectedParticipant[key] || {}),
                              firstname: event.target.value,
                            })
                          }
                          fullWidth
                          required
                        />
                        <TextField
                          label={__("Last Name", TEXT_DOMAIN)}
                          value={selectedParticipant[key]?.lastname || ""}
                          onChange={(event) =>
                            onChangeParticipant(selectedParticipantIndex, key, {
                              ...(selectedParticipant[key] || {}),
                              lastname: event.target.value,
                            })
                          }
                          fullWidth
                          required
                        />
                        <TextField
                          label={__("Email", TEXT_DOMAIN)}
                          type="email"
                          value={selectedParticipant[key]?.email || ""}
                          onChange={(event) =>
                            onChangeParticipant(selectedParticipantIndex, key, {
                              ...(selectedParticipant[key] || {}),
                              email: event.target.value,
                            })
                          }
                          fullWidth
                          required
                        />
                        <TextField
                          label={__("Phone", TEXT_DOMAIN)}
                          value={selectedParticipant[key]?.phone || ""}
                          onChange={(event) =>
                            onChangeParticipant(selectedParticipantIndex, key, {
                              ...(selectedParticipant[key] || {}),
                              phone: event.target.value,
                            })
                          }
                          fullWidth
                          required
                        />
                      </Box>
                    </Box>
                  </>
                ))}
                <Box sx={{ mt: 3 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={selectedParticipant.agree_exit}
                        onChange={(event) =>
                          onChangeParticipant(
                            selectedParticipantIndex,
                            "agree_exit",
                            event.target.checked,
                          )
                        }
                      />
                    }
                    label={__('I give permission for my child to leave at the end of the class.', TEXT_DOMAIN)}
                  />
                </Box>
              </Box>
            )}

            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" gutterBottom>
                {__("License Information", TEXT_DOMAIN)}
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr" },
                  gap: 2,
                }}
              >
                <TextField
                  select
                  label={__("License Type", TEXT_DOMAIN)}
                  value={selectedParticipant.license_type || "hobby"}
                  onChange={(event) =>
                    onChangeParticipant(
                      selectedParticipantIndex,
                      "license_type",
                      event.target.value,
                    )
                  }
                  fullWidth
                  required
                >
                  <MenuItem value="hobby">
                    {__("Hobby License", TEXT_DOMAIN)}
                  </MenuItem>
                  <MenuItem value="competition">
                    {__("Competition License", TEXT_DOMAIN)}
                  </MenuItem>
                </TextField>
                <LessonSelect
                  value={selectedParticipant.lesson_id || ""}
                  lessons={lessons}
                  onChange={(event) =>
                    onChangeParticipant(
                      selectedParticipantIndex,
                      "lesson_id",
                      event.target.value,
                    )
                  }
                />
              </Box>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" gutterBottom>
                {__("Pass'Sport", TEXT_DOMAIN)}
              </Typography>
              <TextField
                label={__("Pass'Sport code (optional)", TEXT_DOMAIN)}
                value={selectedParticipant.pass_sport_code || ""}
                onChange={(event) =>
                  onChangeParticipant(
                    selectedParticipantIndex,
                    "pass_sport_code",
                    event.target.value,
                  )
                }
                helperText={__(
                  "If this person is entitled to the Pass'Sport, enter their code: its amount will be deducted from the price once checked by the club.",
                  TEXT_DOMAIN,
                )}
                fullWidth
              />
              <Typography variant="caption" component="div" sx={{ mt: 0.5 }}>
                <a
                  href="https://www.pass.sports.gouv.fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {__("Am I entitled to the Pass'Sport?", TEXT_DOMAIN)}
                </a>
              </Typography>
            </Box>

            {selectedParticipant.license_type === "hobby" && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  {__("Health Questionnaire", TEXT_DOMAIN)}
                </Typography>
                <UploadField
                  file={selectedParticipant.health_questionnaire}
                  type="health_questionnaire"
                  url={presignUrl}
                  onChange={(file) =>
                    onChangeParticipant(
                      selectedParticipantIndex,
                      "health_questionnaire",
                      file,
                    )
                  }
                />
              </Box>
            )}

            {selectedParticipant.license_type === "competition" && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  {__(
                    "Required Documents for Competition License",
                    TEXT_DOMAIN,
                  )}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Typography
                    variant="caption"
                    component="div"
                    sx={{ display: "block", mb: 0.5 }}
                  >
                    {__("ID Photo", TEXT_DOMAIN)}
                  </Typography>
                  <UploadField
                    file={selectedParticipant.identity_photo}
                    type="identity_photo"
                    url={presignUrl}
                    onChange={(file) =>
                      onChangeParticipant(
                        selectedParticipantIndex,
                        "identity_photo",
                        file,
                      )
                    }
                  />
                </Box>

                <Box>
                  <Typography
                    variant="caption"
                    component="div"
                    sx={{ mb: 0.5 }}
                  >
                    {__("Medical Certificate", TEXT_DOMAIN)}
                  </Typography>
                  <UploadField
                    file={selectedParticipant.medical_certificate}
                    type="medical_certificate"
                    url={presignUrl}
                    onChange={(file) =>
                      onChangeParticipant(
                        selectedParticipantIndex,
                        "medical_certificate",
                        file,
                      )
                    }
                  />
                </Box>
              </Box>
            )}
            <Box sx={{ mt: 3 }}>
              <FormControlLabel control={<Switch
                checked={selectedParticipant.agree_photo}
                onChange={(event) =>
                  onChangeParticipant(
                    selectedParticipantIndex,
                    "agree_photo",
                    event.target.checked,
                  )
                } />} label={__('I consent to being photographed during the classes.', TEXT_DOMAIN)}></FormControlLabel>
            </Box>
            <TextField
              label={__("Additional Information", TEXT_DOMAIN)}
              value={selectedParticipant.comment}
              onChange={(event) =>
                onChangeParticipant(
                  selectedParticipantIndex,
                  "comment",
                  event.target.value,
                )
              }
              multiline
              minRows={2}
              fullWidth
              sx={{ mt: 2 }}
            />
          </CardContent>
        </Card>
      )}

      <Box sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mt: 2,
      }}
      >
        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={onAddParticipant}
        >
          {__("Add a Person", TEXT_DOMAIN)}
        </Button>
        <Button
          variant="contained"
          onClick={onNext}
          disabled={!canNext}
        >
          {__("Next", TEXT_DOMAIN)}
        </Button>
      </Box>
    </Box>
  );
}
