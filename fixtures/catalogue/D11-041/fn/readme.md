Not scored: accepted false negative. ">=4" in dependencies is unbounded, but the same shape is
correct in peerDependencies, overrides, engines and ranges with an upper bound. A line regex
cannot tell the blocks apart; tried on 122 real repositories on 2026-12-29: 0 of 15 new hits were
real. Needs key-path matching (dependencies.*) in keur.
