# Balanced Brackets Checker

Entry for the make.fun bounty [First to pass: balanced brackets checker](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc).

![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/bytegolf-4821/balanced-brackets/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/bytegolf-4821/balanced-brackets/reward.svg)

`main.ts` reads the single input file in `/input` (or `$MAKEFUN_INPUT_DIR`) and
writes one verdict per line to `/output` (or `$MAKEFUN_OUTPUT_DIR`): `true`
when the line's brackets `()[]{}` are balanced and properly nested, `false`
otherwise. Every other character is ignored, lines end at LF only, and the
scan works on raw bytes so multi-byte UTF-8 can never be mistaken for a
bracket or a line ending.
