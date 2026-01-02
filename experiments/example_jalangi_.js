J$.iids = {"nBranches":4,"originalCodeFileName":"/Users/choems/code/Jalangi2/experiments/example.js","instrumentedCodeFileName":"/Users/choems/code/Jalangi2/experiments/example_jalangi_.js"};
jalangiLabel2:
    while (true) {
        try {
            J$.Se(281, '/Users/choems/code/Jalangi2/experiments/example_jalangi_.js', '/Users/choems/code/Jalangi2/experiments/example.js');
            function foo() {
                jalangiLabel0:
                    while (true) {
                        try {
                            J$.Fe(41, arguments.callee, this, arguments);
                            arguments = J$.N(49, 'arguments', arguments, 4);
                            J$.X1(33, J$.M(25, J$.R(9, 'console', console, 2), 'log', 0)(J$.T(17, "foo", 21, false)));
                        } catch (J$e) {
                            J$.Ex(329, J$e);
                        } finally {
                            if (J$.Fr(337))
                                continue jalangiLabel0;
                            else
                                return J$.Ra();
                        }
                    }
            }
            function bar() {
                jalangiLabel1:
                    while (true) {
                        try {
                            J$.Fe(89, arguments.callee, this, arguments);
                            arguments = J$.N(97, 'arguments', arguments, 4);
                            J$.X1(81, J$.M(73, J$.R(57, 'console', console, 2), 'log', 0)(J$.T(65, "bar", 21, false)));
                        } catch (J$e) {
                            J$.Ex(345, J$e);
                        } finally {
                            if (J$.Fr(353))
                                continue jalangiLabel1;
                            else
                                return J$.Ra();
                        }
                    }
            }
            foo = J$.N(297, 'foo', J$.T(289, foo, 12, false, 41), 0);
            bar = J$.N(313, 'bar', J$.T(305, bar, 12, false, 89), 0);
            J$.N(321, 'i', i, 0);
            for (var i = J$.X1(121, J$.W(113, 'i', J$.T(105, 0, 22, false), i, 3)); J$.X1(369, J$.C(16, J$.B(10, '<', J$.R(129, 'i', i, 1), J$.T(137, 10, 22, false), 0))); J$.X1(377, J$.B(34, '-', i = J$.W(161, 'i', J$.B(26, '+', J$.U(18, '+', J$.R(153, 'i', i, 1)), J$.T(145, 1, 22, false), 0), i, 2), J$.T(169, 1, 22, false), 0))) {
                if (J$.X1(361, J$.C(8, J$.B(50, '===', J$.B(42, '%', J$.R(177, 'i', i, 1), J$.T(185, 2, 22, false), 0), J$.T(193, 0, 22, false), 0)))) {
                    J$.X1(217, J$.F(209, J$.R(201, 'foo', foo, 1), 0)());
                } else {
                    J$.X1(241, J$.F(233, J$.R(225, 'bar', bar, 1), 0)());
                }
            }
            J$.X1(273, J$.M(265, J$.R(249, 'console', console, 2), 'log', 0)(J$.T(257, "done", 21, false)));
        } catch (J$e) {
            J$.Ex(385, J$e);
        } finally {
            if (J$.Sr(393)) {
                J$.L();
                continue jalangiLabel2;
            } else {
                J$.L();
                break jalangiLabel2;
            }
        }
    }
// JALANGI DO NOT INSTRUMENT
