/*
  EBTCalc
  (C) Copyright 2026, Eric Bergman-Terrell

  This file is part of EBTCalc.

  EBTCalc is free software: you can redistribute it and/or modify
  it under the terms of the GNU General Public License as published by
  the Free Software Foundation, either version 3 of the License, or
  (at your option) any later version.

  EBTCalc is distributed in the hope that it will be useful,
  but WITHOUT ANY WARRANTY; without even the implied warranty of
  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  GNU General Public License for more details.

  You should have received a copy of the GNU General Public License
  along with EBTCalc.  If not, see <http://www.gnu.org/licenses/>.
*/

module.exports = class Constants {
    static get YES_NO_CANCEL() { return ['Yes', 'No', 'Cancel']; }
    static get OK() { return ['OK']; }

    static get DEFAULT_MINIMUM_FRACTION_DIGITS() { return undefined; }
    static get DEFAULT_SCIENTIFIC_NOTATION_DIGITS() { return 10; }
    static get DEFAULT_MAX_FLOAT_DIGITS() { return 20; }

    static get VERSION_CHECK_INTERVAL_DAYS() { return 7; }

    static get OPERATOR_CHARS() { return ['+', '-', '*', '/', '^', '%', '!']; }

    static get MIN_WINDOW_WIDTH() { return 200; }

    static get MIN_WINDOW_HEIGHT() { return 200; }
};
